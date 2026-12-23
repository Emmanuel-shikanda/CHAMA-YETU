let chamaModel = require('../model/chamaModel');

let chamaMemberModel = require ('../model/chamaMemberModel');

let cyclemodel = require('../model/cycleModel');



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
        end: '-',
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
        requestedSlots:member.requestedSlots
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
let startDate = req.body.start;

let members = req.body.members || [];


let slots = req.body.slots || {};


if(!Array.isArray(members)){
    members = [members];
}

let chamaId = req.params.id;

let chama = await chamaModel.findById(chamaId);

if(!chama){
    return res.redirect('dashboard');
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

let selectedDate = new Date(startDate);
let today = new Date();

today.setHours(0,0,0,0)

if(!startDate || isNaN(selectedDate.getTime()) || selectedDate < today){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-date');
}

let validMembers = await chamaMemberModel.find({
_id:{$in:members},
chama:chamaId,
status:'active'
})


if(validMembers.length !== members.length){
    return res.redirect('/manager/' +chamaId+ '/cycles?error=invalid-date');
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

if(selectedSlots > member.requestedSlots){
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
startDate:selectedDate,
members:cycleMembers,
totalRounds:totalRounds
})

await newCycle.save();

return res.redirect('/manager/' +chamaId+ '/cycles?success=created');


}
catch(err){

console.log(err);
return res.status(500).send('unable to create cycle');


}
}

























