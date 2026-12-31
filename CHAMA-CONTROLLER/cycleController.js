let chamaModel = require('../model/chamaModel');

let chamaMemberModel = require ('../model/chamaMemberModel');

let cyclemodel = require('../model/cycleModel');

let notificationModel = require('../model/notificationsModule');

let mongoose = require('mongoose');

let updateCycleRounds = require('../cycleScheduler');

let contributionModel = require('../model/contributionModel');


module.exports.cycles_get = async function(req,res){

try{

    let selectedChama = await chamaModel.findById(req.params.id);

    if(!selectedChama){
        return res.status(404).send('chama not found');
    }

    let cycleList = await cyclemodel.find({
        chama:req.params.id
    }).sort({cycleNumber:-1})

    let activeMember =  await chamaMemberModel.countDocuments({
        chama:req.params.id,
        status:'active'
    })

    let suspendedMembers = await chamaMemberModel.countDocuments({
        chama:req.params.id,
        status:'suspended'
    })

    let memberList = await chamaMemberModel.find({
        chama:req.params.id,
        status:'active'
    }).populate('user','fullname profilePicture').sort({memberNumber:1});



 return res.status(200).render('managercycle',{
  user:res.locals.user,
  chama:selectedChama,
  activeMembers:activeMember,
  suspendedMembers:suspendedMembers,
  cycles: cycleList.map(function(cycle){
    return {
        number: cycle.cycleNumber,
        name: cycle.name,
        participants: cycle.members.length,
        capacity: selectedChama.maxMembers,
        amount: 'KES ' + cycle.contributionAmount.toLocaleString('en-KE'),
        frequency: cycle.frequency,
        start: cycle.startDate.toISOString().slice(0, 10),
        end: cycle.endDate
            ?cycle.endDate.toISOString().slice(0,10)
            :'-',
        status: cycle.status,
        round: cycle.currentRound,
        totalRounds: cycle.totalRounds
    };
}),
  success:req.query.success || null,
error:req.query.error || null,
  memberList: memberList.map(function(member){
    return{
        id:member._id,
        name:member.user.fullname,
        no:member.memberNumber,
        photo:member.user.profilePicture || '',
        requestedSlots:member.requestedSlots,
        isChairman:member.user._id.toString() === selectedChama.chairman.toString()
    };
  })
 })


}
catch(err){

    console.log('cycles page error: ',err);

    return res.status(500).send('unable to load cycles');

}

}



module.exports.createCycle_Post = async function(req,res){
    let chamaId = req.params.id;

try{

let existingCycle = await cyclemodel.findOne({
chama:req.params.id,
status:{$in: ['ready','active']}
});

if(existingCycle){
        return res.redirect('/manager/' +chamaId+ '/cycles?error=you have an unfinished cycle already exists');
}


let name = req.body.name;
let amount = Number(req.body.amount);
let frequency = req.body.frequency;
let excludedDays = frequency === 'daily' ? (req.body.excludedDays || []) : [];
let startDate = req.body.start;

let members = req.body.members || [];


let slots = req.body.slots || {};


if(!Array.isArray(members)){
    members = [members];
}



let chama = await chamaModel.findById(chamaId);

if(!chama){
    return res.redirect('dashboard');
}

let chairmanMembership = await
chamaMemberModel.findOne({
    chama:chamaId,
    user:chama.chairman,
    status:{$in:['active','suspended']}

})

if(!chairmanMembership || 
    (chairmanMembership.status === 'suspended' &&
        chairmanMembership.suspensionReason !== 'not-selected'
    )){
        return res.redirect('/manager/'+ chamaId + '/cycles?error=chairman-membership-not-found');
    }

let chairmanMemberId = chairmanMembership._id.toString();

if(!members.some(function(id){
    return id.toString()===
    chairmanMemberId;
})){
    members.push(chairmanMemberId);
}



if(members.length < 3){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=minimum-members');
}


if(!name || name.length > 80 ){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-name');
}

if(!Number.isFinite(amount) || amount < 1){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-amount');
}

let allowedFrequencies = ['daily','weekly','biweekly','monthly'];

if(!allowedFrequencies.includes(frequency)){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-frequency');
}


let allowedDays = [
'Monday',
'Tuesday',
'Wednesday',
'Thursday',
'Friday',
'Saturday',
'Sunday'
]

if(!Array.isArray(excludedDays)){
   excludedDays = [excludedDays];
}


if(!excludedDays.every(function(day){
    return allowedDays.includes(day);
})){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-days');  
}

if(frequency === 'daily' && excludedDays.length === 7){
   return res.redirect('/manager/' +chamaId+ '/cycles?error=all-days-excluded');   
}

let selectedDate = new Date(startDate);
let today = new Date();

today.setHours(0,0,0,0)

if(!startDate || isNaN(selectedDate.getTime()) || selectedDate < today){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-date');
}

let validMembers = await chamaMemberModel.find({
_id:{$in:members},
chama:chamaId,
$or:[
    {status:'active'},
    {
        status:'suspended',
        suspensionReason:'not-selected'
    }
]
})


if(validMembers.length !== members.length){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-members');
}


let cycleNumber = await cyclemodel.countDocuments({
    chama:chamaId
}) + 1;

let totalRounds = 0
let cycleMembers = []


for(let member of validMembers){

let selectedSlots = Number(slots[member._id]);


if(!Number.isInteger(selectedSlots)){

return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-slots');

}

if(selectedSlots < 1){
   return res.redirect('/manager/' + chamaId + '/cycles?error=invalid-slots'); 
}

if(selectedSlots > chama.maxSlotsPerMember){
   return res.redirect('/manager/' + chamaId + '/cycles?error=invalid-slots'); 
}

cycleMembers.push({
    member:member._id,
    slots:selectedSlots
})

totalRounds += selectedSlots;

}

let newCycle = new cyclemodel({
chama:chamaId,
cycleNumber:cycleNumber,
name:name,
contributionAmount:amount,
frequency:frequency,
excludedDays:frequency === 'daily' ?  excludedDays :[],
startDate:selectedDate,
members:cycleMembers,
totalRounds:totalRounds,

})

await newCycle.save();

await chamaMemberModel.updateMany(
    {
        chama:chamaId,
        status:'active',
        _id:{$nin:members}
    },
    {
        $set:{
            status:'suspended',
            suspensionReason:'not-selected'
        }
    }
)
await chamaMemberModel.updateMany(
   {
   _id:{$in:members},
   chama:chamaId,
   status:'suspended',
   suspensionReason:'not-selected'
   },
   {
    $set:{
        status:'active',
        suspensionReason:null
    }
   }
)

//notification for selected participants.

let batchId = new mongoose.Types.ObjectId();

let notifications = validMembers.map(function(member){

let allocatedMember = cycleMembers.find(function(item){
    return item.member.toString()===member._id.toString();
});

return{
batchId:batchId,
chama:chamaId,
recipient:member.user,
audience:'member',
title:'New cycle created: '+ name,
message:
    'The ' + name + ' cycle has been created. \n\n' +

    'CYCLE DETAILS\n'+

    'contribution: KES ' + amount.toLocaleString('en-KE') + '\n' +
    'Frequency: ' + frequency + '\n' +
    'start date :' + selectedDate.toISOString('en-KE').slice(0,10) + '\n\n' +

    'YOUR PARTICIPATION\n'+

    'slots requested: ' + member.requestedSlots + '\n' +
    'slots allocated: ' + allocatedMember.slots + '\n\n' ,
    category:'membership'

};


});

await notificationModel.insertMany(notifications)

//notification for selected chairman.

let chairmanNotification = {
batchId:batchId,
chama:chamaId,
recipient:chama.chairman,
audience:'chairman',
title:'cycle created successfully',
message:
    ' your cycle ' + name + ' cycle has been created successfully .\n\n' +

    'CYCLE DETAILS\n\n'+

    'contribution: KES ' + amount.toLocaleString('en-KE') + '\n' +
    'Frequency: ' + frequency + '\n' +
    'start date :' + selectedDate.toISOString('en-KE').slice(0,10) + '\n' +
    'total rounds : ' + totalRounds,
    
    category:'membership'

};



;

await notificationModel.insertMany(chairmanNotification)




return res.redirect('/manager/' +chamaId+ '/cycles?success=created');


}
catch(err){

console.log(err);
return res.status(500).send('unable to create cycle');


}
}



module.exports.startCycle_Post = async function(req,res){

let chamaId = req.params.id;

try{

let cycle = await cyclemodel.findOne({
chama:chamaId,
cycleNumber:req.params.number
})

if(!cycle){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=cycle-not-found');
}

if(cycle.status !== 'ready'){
     return res.redirect('/manager/' +chamaId+ '/cycles?error=cycle-not-ready');
}

let rounds = [];

let currentDate = new Date(cycle.startDate);

let roundNumber = 1;

function getNextDate(date){

    let nextDate = new Date (date);

    if(cycle.frequency === 'daily'){
        nextDate.setUTCDate(nextDate.getUTCDate() + 1);
    }

    else if(cycle.frequency === 'weekly'){
        nextDate.setUTCDate(nextDate.getUTCDate() + 7);
    }

    else if(cycle.frequency === 'biweekly'){
        nextDate.setUTCDate(nextDate.getUTCDate() + 14);
    }


    else if(cycle.frequency === 'monthly'){

    let originalDay = nextDate.getUTCDate();

    nextDate.setUTCDate(1);

    nextDate.setUTCMonth(nextDate.getUTCMonth() + 1);

    let lastDay = new Date(
        Date.UTC(
            nextDate.getFullYear(),
            nextDate.getUTCMonth() + 1,
            0
        )
    ).getUTCDate();

    nextDate.setUTCDate(Math.min(originalDay,lastDay));

    }

return nextDate;

}

function isExcludedDay(date){

let dayNumber = date.getUTCDay();


let dayNames = [
'Sunday',
'Monday',
'Tuesday',
'Wednesday',
'Thursday',
'Friday',
'Saturday'
]

let dayName = dayNames[dayNumber];

return cycle.excludedDays.includes(dayName);


}

for(let cycleMember of cycle.members){

for(let slot = 1; slot<=cycleMember.slots; slot++){

    while(isExcludedDay(currentDate)){
    currentDate = getNextDate(currentDate)
    }
    rounds.push({
        roundNumber:roundNumber,
        member: cycleMember.member,
        scheduledDate: new Date(currentDate),
        status:'upcoming'
    })

    roundNumber ++;

    currentDate = getNextDate(currentDate);

}


}

cycle.rounds = rounds;

let contributions = [];

for(let round of rounds){

for(let cycleMember of cycle.members){

contributions.push({
chama:chamaId,
cycle:cycle._id,
roundNumber:round.roundNumber,
member:cycleMember.member,

amountDue:cycle.contributionAmount,
amount:0,
balance:cycle.contributionAmount,
status:'pending'

})


}

}




if(rounds.length > 0){
    cycle.endDate = rounds[rounds.length - 1].scheduledDate;
}

cycle.status = 'active';

cycle.currentRound = 0;

await cycle.save();

await contributionModel.insertMany(contributions);

await updateCycleRounds();

//get chama details

let chama = await chamaModel.findById(chamaId);

//get participating members


let memberIds = cycle.members.map(function(item){
    return item.member;
})

let participattingMembers = await chamaMemberModel.find({
    _id:{$in:memberIds },
    chama:chamaId,
    status:'active'
})

//first contribution date

let firstContributionDate = rounds[0].scheduledDate
.toISOString()
.slice(0,10)


//notification for participating members

let membershipBatchId = new mongoose.Types.ObjectId();

let memberNotifications =  participattingMembers.map(function(member){
    

    let allocatedMember = cycle.members.find(function(item){
        return item.member.toString()=== member._id.toString();
    })


return{
batchId: membershipBatchId,
chama:chamaId,
recipient:member.user,
audience:'member',
title:'cycle started: '+ cycle.name,
message:
    'The ' + cycle.name + ' cycle has officially started.\n\n' +

    'CYCLE DETAILS\n'+

    'contribution: KES ' + cycle.contributionAmount.toLocaleString('en-KE') + '\n' +
    'Frequency: ' + cycle.frequency + '\n' +
   'First contribution date: ' + firstContributionDate + '\n\n' +

    'YOUR PARTICIPATION\n'+

    'Allocated slots: ' + allocatedMember.slots + '\n' +
    'total cycle rounds ' + cycle.totalRounds,
    
    category:'contribution'
};


});

if(memberNotifications.length > 0){
await notificationModel.insertMany(memberNotifications);

}


//notification for the chairman


if(chama && chama.chairman){

await notificationModel.create({
batchId: new mongoose.Types.ObjectId(),
chama:chamaId,
recipient:chama.chairman,
audience:'chairman',
title:'Cycle started Successsfully',
message:
    'your cycle' + cycle.name + ' has officially started.\n\n' +

    'CYCLE DETAILS\n'+

    'contribution: KES ' + cycle.contributionAmount.toLocaleString('en-KE') + '\n' +
    'Frequency: ' + cycle.frequency + '\n' +
   'First contribution date: ' + firstContributionDate + '\n\n' +
   'total rounds: '+ cycle.totalRounds + '\n' +
   'Expected completion date : '+
   cycle.endDate.toISOString().slice(0,10),

    category:'system'
})


}




return res.redirect('/manager/' +chamaId+ '/cycles?success=cycle-started');


}
catch(err){


console.log(err)
return res.status(500).send('unable to start cycle');

}


}


module.exports.deleteCycle_post = async function(req,res){
    let chamaId = req.params.id;

try{

let cycle = await cyclemodel.findOne({
    chama:chamaId,
    cycleNumber:req.params.number
}).populate({
    path:'members.member',
    select:'user',
    populate:{
        path:'user',
        select:'_id'
    }
})

if(!cycle){
  return res.redirect('/manager/' +chamaId+ '/cycles?error=cycle-not-found');  
}

if(cycle.status === 'active' || cycle.status === 'completed'){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=cycle-cannot-be-deleted');
}

let batchId = new mongoose.Types.ObjectId();

let notifications = cycle.members
.filter(function(item){
    return item.member && item.member.user;
}).map(function(item){
    return{
        chama:chamaId,
        batchId:batchId,
        recipient:item.member.user._id,
        audience:'member',
        title:'Cycle Deleted',
        message:'The cycle "' + cycle.name + '" has been deleted by the chairman.',
        category:'system'
    };
});

let chama = await chamaModel.findById(chamaId).select('chairman');

if(chama && chama.chairman){
    notifications.push({
        chama:chamaId,
        batchId:batchId,
        recipient:chama.chairman,
        audience:'chairman',
        title:'Cycle Deleted',
        message:'The cycle "' + cycle.name + '" has been deleted.',
        category:'system'
    })
}




if(notifications.length>0){
    await notificationModel.insertMany(notifications);
}

await cyclemodel.findByIdAndDelete(cycle._id);


 return res.redirect('/manager/' +chamaId+ '/cycles?success=cycle-deleted');


}
catch(err){

console.log(err)

 return res.status(500).send('unable to delete cycle');

}


}
























