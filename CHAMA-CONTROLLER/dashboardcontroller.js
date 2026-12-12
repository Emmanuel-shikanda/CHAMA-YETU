//imports

let crypto= require('crypto');

let chamaMember = require('../model/chamaMemberModel');

//import-chama

let chama = require('../model/chamaModel');

let {routerProtection,checkUser} = require('../middleware/routerprotection');


let {sendingWelcomeEmail,sendingResetEmail,sendingCreateChamaEmail} = require('../utils/emails');

let chamaMemberModel = require('../model/chamaMemberModel');

let chamaRulesModel = require('../model/chamaRulesModel');

let notificationModel = require('../model/notificationsModule');



module.exports.dashboard_get= async function(req,res){

try{
// logged-in-user
  let userId = res.locals.user._id;

  //logged-in-user

 let memberships = await chamaMemberModel.find({
  user:userId
 }).populate('chama')


 let chamas = memberships.map(function(membership){

let selectedChama = membership.chama;

if(!selectedChama){
  return null
}

return{
...selectedChama.toObject(),
membershipId:membership._id,
membershipStatus:membership.status,
membershipRole:selectedChama.chairman.toString()===userId.toString()
? 'chairman'
:'member',
requestedSlots:membership.requestedSlots

}







 })

 chamas = chamas.filter(function(chama){
return chama !== null

 })



return res.render('dashboard',{
    user:res.locals.user,
    chamas:chamas,
    success:req.query.success,
    error:req.query.error

});

}
catch(err){

  console.log(err);

  return res.status(500).render('dashboard',{
     user:res.locals.user,
     chamas:[],
     error:'unable to load your dashboard',
     success:''

  })


}


}



module.exports.dashboard_post=async function(req,res){

  console.log('dashboard-post-reached');
    try{

let {
  chamaName,
  type,
  contributionAmount,
  frequency,
  maxMembers,
  startDate,
  maxSlotsPerMember,
  payoutOrder,
  description
}=req.body

console.log(req.body);

//generating the join code

let joinCode = crypto.randomBytes(3).toString('hex').toUpperCase();

//logged-in-user

let userId = res.locals.user._id;

//check if user uploaded image

console.log(req.file)

let coverImage = req.file ? '/uploads/chamaCovers/' + req.file.filename : null;


//chama-data

let chamaData = {
  chamaName,
  type,
  contributionAmount,
  frequency,
  maxMembers,
  startDate,
  maxSlotsPerMember,
  payoutOrder,
  description,
  joinCode,
  createdBy:userId,
  chairman:userId,
  coverImage:coverImage
}

let newChama = new chama(chamaData);

await newChama.save();

await chamaMember.create({
user:userId,
chama:newChama._id,
status:'active',
memberNumber:1,
requestedSlots:1
})

await sendingCreateChamaEmail(
  res.locals.user.email,
  res.locals.user.fullname,
  newChama.chamaName,
  newChama.createdAt                        
)

return res.redirect('/manager/' + newChama._id);

}
catch(err){

console.log(err)

let userId = res.locals.user._id;

  //logged-in-user

  let chamas = await chama.find({
    $or:[
        {createdBy:userId},
        {chairman:userId}
    ]
  });



return res.status(500).render('dashboard',{
    user:res.locals.user,
    chamas:chamas,
    error:'chama creaion failed please check tour details again'

});


}


}



module.exports.joincodePending_get= async function(req,res){
try{

let membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:res.locals.user._id,
status:'pending'
}).populate('chama');

if(!membership || !membership.chama){
  return res.redirect('/dashboard')
}

let currentMembers = await chamaMemberModel.countDocuments({
  chama:membership.chama.id,
  status:'active'
})

let chamaRulesData = await chamaRulesModel.findOne({
  chama:membership.chama._id
})


return res.render('joinCodePending',{
  chama:membership.chama,
  requestedSlots:membership.requestedSlots,
  currentMembers:currentMembers,
  rules:chamaRulesData ? chamaRulesData.rules : [],
  membershipId:membership._id
})



}catch(err){

console.log(err);

return res.redirect('/dashboard?error=server-error')


}
}




module.exports.joincodePending_Post = async function(req,res){

try{

  // get invitation code

  let inviteCode = (req.body.invite_code || '').trim().toUpperCase();

  if(!inviteCode){
    return res.redirect('/dashboard?error=empty-code')
  }

  //selected-chama-by-invitation code

  let selectedChama = await chama.findOne({
    joinCode:inviteCode
  })

//if-chama-is-not-found
if(!selectedChama){
  return res.redirect('/dashboard?error=invalid-code')
}

//check-if-membership-is-open
if(!selectedChama.membershipOpen){
  return res.redirect('/dashboard?error=membership-closed')
}

let existingMemberShip = await chamaMemberModel.findOne({
  user:res.locals.user._id,
  chama:selectedChama._id
})

if(existingMemberShip){
  return res.redirect('/dashboard?error=already-requested')
}





//number-of-slots-requested-by-user

let requestedSlots = Number(req.body.slots);

if(
!Number.isInteger( requestedSlots) ||
 requestedSlots < 1 ||
 requestedSlots > selectedChama.maxSlotsPerMember
){
  return res.redirect('/dashboard?error=invalid-slots');
}

//caculating occupied slots 

let occupiedSlots = await chamaMemberModel.aggregate([
{
  $match:{
    chama:selectedChama._id,
    status:{$in:['active','pending']}
  }

},
{
$group:{
  _id:null,
  total:{$sum:'$requestedSlots'}
}

}


])

let currentSlots;

if(occupiedSlots.length > 0){
  currentSlots = occupiedSlots[0].total;
}else{
  currentSlots = 0;
}

//check-if-chama-is-full
if(currentSlots + requestedSlots > selectedChama.maxMembers){
  return res.redirect('/dashboard?error=chama-full');
}



//know-position-of-last-member-in-the-chama

let lastMember = await chamaMemberModel.findOne({
chama:selectedChama._id
}).sort({memberNumber:-1})


//number-of-the-new-member

let nextMemberNumber;

if(lastMember){
  nextMemberNumber = lastMember.memberNumber + 1;
}
else{
  nextMemberNumber = 1;
}

//create-member-in-the-next-model

let newMembership = new chamaMemberModel({
user:res.locals.user._id,
chama:selectedChama._id,
status:'pending',
memberNumber:nextMemberNumber,
requestedSlots:requestedSlots
})

await newMembership.save();

await notificationModel.create({
chama:selectedChama._id,
batchId:newMembership._id,
recipient:selectedChama.chairman,
title:'New membership request',
message:res.locals.user.fullname + ' has requested to join ' + selectedChama.chamaName,
category:'membership',
isread:false,
chairmanIsRead:false
})


return res.redirect('/joinCodePending/'+ newMembership._id);



  }
catch(err){
console.log(err);

return res.redirect('/dashboard?error=server-error')


}



}




module.exports.joinpending_cancel = async function(req,res){

try{
//find-and-delete-memebership

let membership = await chamaMemberModel.findOneAndDelete({
  _id:req.params.membershipId,
  user:res.locals.user._id,
  status:'pending'
})

//if-membership-not-found

if(!membership){
  return res.redirect('/dashboard?error=cancel-failed')
}

return res.redirect('/dashboard?success=request-cancelled')


}

catch(err){



console.log(err);

return res.redirect('/dashboard?error=server-error')


}



}








