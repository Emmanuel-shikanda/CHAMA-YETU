


let chamaModel = require('../model/chamaModel');

let chamaMemberModel = require('../model/chamaMemberModel');

let notificationModel = require('../model/notificationsModule');

let cyclemodel = require('../model/cycleModel')



module.exports.dashMemebr_get= async function(req,res){

let selectedChama =  await chamaModel.findById(req.params.id);

if(!selectedChama){
 return res.redirect('/dashboard')
}

let currentCycle = await cyclemodel.findOne({
    chama:req.params.id,
    status:'active'
})
let membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
chama:req.params.id,
user:res.locals.user._id,
status:'active'
})

if(!membership){
 return res.redirect('/dashboard')
}
let myRounds =[];

if(currentCycle){
    myRounds = currentCycle.rounds.filter(function(round){
        return round.member.toString() === membership._id.toString();
    })
}

let activeRound = null;
let mynextPayout = null;

if(currentCycle){

activeRound = currentCycle.rounds.find(function(round){
    return round.status === 'current';
})

mynextPayout = myRounds.find(function(round){
    return round.status === 'current' || round.status === 'upcoming';
})

}

let mySlotNumber = null;

if(myRounds.length > 0){

let sortedRounds = myRounds.slice().sort(function(a,b){
    return a.roundNumber - b.roundNumber;
})

mySlotNumber = sortedRounds[0].roundNumber;

}



let targetAmount = 0;

if(currentCycle){
    targetAmount = currentCycle.contributionAmount * currentCycle.totalRounds
}

let nextPayoutRecipient = null;

if(mynextPayout){

nextPayoutRecipient = await chamaMemberModel.findById(
    mynextPayout.member
).populate('user');
}


let totalMembers = await chamaMemberModel.countDocuments({
    chama:req.params.id,
    status:'active'
})

let announcements = await notificationModel.find({
chama:req.params.id,
recipient:res.locals.user._id,
audience:{$in:['member','both']},
isRead:false
})
.sort({createdAt:-1})
.limit(5);


res.render('memberDash',{
    user:res.locals.user,
    chama:selectedChama,
    chamaId:selectedChama._id.toString(),
    firstName:res.locals.user.fullname,
    chamaName:selectedChama.chamaName,
    chamaPhoto:selectedChama.coverImage,
    totalMembers:totalMembers,
    membership:membership,
    announcements:announcements,
    currentCycle:currentCycle,
    myRounds:myRounds,
    activeRound:activeRound,
    mynextPayout:mynextPayout,
    targetAmount:targetAmount,
    myNextPayout:mynextPayout,
    nextPayoutRecipient:nextPayoutRecipient,
    mySlotNumber:mySlotNumber,
    portal:'member'
   
})


}