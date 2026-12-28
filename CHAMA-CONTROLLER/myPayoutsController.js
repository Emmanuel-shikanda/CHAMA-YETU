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

    res.render('membersPayouts', {
        chama: res.locals.chama,
        user: res.locals.user,
        membership:membership,

        pot: 'KES 9,000',
        round: 2,
        totalRounds: 12,
        nextRecipient: 'John Doe',
        payoutDate: '25 Dec 2026',

        slots: [
            {
                slot: 1,
                name: 'John Doe',
                status: 'paid',
                amount: 'KES 9,000',
                photo: '',
                isMe: false
            },
            {
                slot: 2,
                name: 'Your Name',
                status: 'current',
                amount: 'KES 9,000',
                photo: '',
                isMe: true
            },
            {
                slot: 3,
                name: 'Jane Doe',
                status: 'upcoming',
                amount: 'KES 9,000',
                photo: '',
                isMe: false
            }
        ]
    });
};









    


















