let User = require('../model/user');

let chamaModel = require('../model/chamaModel');


const chamaMemberModel = require('../model/chamaMemberModel');

const cycleModel = require('../model/cycleModel');




module.exports.myPayouts_get = async function(req, res) {
    try {

        let chamaId = req.params.id;

        let selectedChama = await chamaModel.findById(chamaId);

        if (!selectedChama) {
            return res.status(404).send('chama-not-found');
        }

        // Find membership
        let memeberShip = await chamaMemberModel.findOne({
            user: res.locals.user._id,
            chama: chamaId,
            status: 'active'
        });

        if (!memeberShip) {
            return res.status(403).send('you are not an active member of this chama');
        }

        let activeCycle = await cycleModel.findOne({
            chama: chamaId,
            status: 'active'
        }).populate({
            path: 'rounds.member',
            populate: {
                path: 'user',
                select: 'fullname profilePicture'
            }
        });

        let nextRound = null;

        if (activeCycle) {
            nextRound = activeCycle.rounds.find(function(round) {
                return round.status === 'upcoming' && round.member;
            });

            if (!nextRound) {
                nextRound = activeCycle.rounds.find(function(round) {
                    return round.status === 'current' && round.member;
                });
            }
        }

        let pot = 0;

        if (activeCycle) {
            pot = activeCycle.contributionAmount * activeCycle.totalRounds;
        }

        let round = activeCycle ? activeCycle.currentRound : 0;

        let totalRounds = activeCycle ? activeCycle.totalRounds : 0;

        let nextRecipient = 'Not scheduled';

        if (nextRound && nextRound.member && nextRound.member.user) {
            nextRecipient = nextRound.member.user.fullname;
        }

        let payoutDate = nextRound ? nextRound.scheduledDate : null;

        let slots = [];

        if (activeCycle) {
            slots = activeCycle.rounds.map(function(round) {
                return {
                    slot: round.roundNumber,
                    name: round.member && round.member.user
                        ? round.member.user.fullname
                        : 'Member not found',
                    status: round.status,
                    amount: 'KES ' + pot.toLocaleString('en-KE'),
                    photo: round.member && round.member.user
                        ? round.member.user.profilePicture
                        : ''
                };
            });
        }

        return res.status(200).render('payouts', {
            pot: 'KES ' + pot.toLocaleString('en-KE'),
            round: round,
            totalRounds: totalRounds,
            nextRecipient: nextRecipient,
            payoutDate: payoutDate,
            slots: slots,
            user: res.locals.user,
            chama: selectedChama,
            membership: memeberShip,
            error: null
        });

    }
    catch (err) {

        console.log(err);

        return res.status(500).send('errro occured');

    }
};


module.exports.membersPayouts_get = async function(req,res){
let membership = await chamaMemberModel.findOne({
user:res.locals.user._id,
chama:req.params.id

})

let cycle = await cycleModel.findOne({
    chama:req.params.id,
    status:'active'
}).populate({
    path:'rounds.member',
    populate:{
        path:'user',
        select:'fullname profilePicture'
    }
})

if(!cycle){
    return res.render('membersPayouts',{
        chama:res.locals.chama,
        user:res.locals.user,
        membership:membership,
        pot:0,
        round:0,
        totalRounds:0,
        nextRecipient:'Not available',
        payoutDate:'Not sheduled',
        slots:[]
    })
}

let currentRound = cycle.rounds.find(function(round){
    return round.status === 'current';
});
let nextRound = cycle.rounds.find(function(round){
    return round.status === 'upcoming';
});

let pot = cycle.contributionAmount * cycle.totalRounds;

let slots = cycle.rounds.map(function(round){

    let member = round.member;

    let user = member ? member.user : null;

    let status = round.status;

    if(status === 'completed'){
        status = 'paid'
    }

    return {
        slot:round.roundNumber,
        name:user ? user.fullname : 'UnKnown Member',
        status:status,
        amount:'KES ' + pot.toLocaleString('en-KE'),
        photo:user ? user.profilePicture : '',
        isMe:user && String(user._id) === String(res.locals.user._id)
    }











})

let nextRecipient = nextRound && nextRound.member && nextRound.member.user
   ? nextRound.member.user.fullname
   :'Not available'

let payoutDate = nextRound
   ? new Date(nextRound.scheduledDate).toLocaleDateString('en-GB',{
   day: '2-digit',
   month:'short',
   year:'numeric'
   })
   : 'Not sheduled'

  res.render('membersPayouts',{
    chama:res.locals.chama,
    user:res.locals.user,
    membership:membership,
    pot:'KES ' + pot.toLocaleString('en-KE'),
    round:currentRound ? currentRound.roundNumber : cycle.currentRound,
    totalRounds:cycle.totalRounds,
    nextRecipient:nextRecipient,
    payoutDate:payoutDate,
    slots:slots
  })



   
};









    


















