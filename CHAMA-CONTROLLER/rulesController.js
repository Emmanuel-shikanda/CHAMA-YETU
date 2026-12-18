let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');

let chamaRulesModel = require('../model/chamaRulesModel');

let notificationModel = require('../model/notificationsModule');


let mongoose = require('mongoose');



module.exports.rules_get= async function(req,res){

    try{
//find my chama

let selectedChama = await  chamaModel.findById(req.params.id).populate('chairman');

if(!selectedChama){
return res.status(404).send('chama-not-found');
}

let totalmembers = await members.countDocuments({
    chama:selectedChama._id,
    status:'active'
    
})

//url-protection

if(selectedChama.chairman._id.toString() !== res.locals.user._id.toString()){
return res.status(403).send('Access denied');
}

let rulesData = await chamaRulesModel.findOne({
chama:selectedChama._id
})

let transferMembers = await members.find({
    chama:selectedChama._id,
    status:'active',
    user:{$ne:selectedChama.chairman._id}
}).populate('user');

 transferMembers = transferMembers.filter(function(member){
    return member.user !== null
 })

res.render('rules',{
totalmembers:totalmembers,
rulesData:rulesData,
chama:selectedChama,
success:req.query.success || null,
error:req.query.error || null,

transferCandidates:transferMembers.map(function(member){
return{
id:member._id.toString(),
name:member.user.fullname,
no:member.memberNumber,
since:new Date(member.joinedAt).toLocaleDateString('en-GB',{
    month:'short',
    year:'numeric'
}),
role:'member',
status:'Active',
photo:member.user.profilePicture || ''

}
})
})

}
catch(err){

console.log(err)

return res.redirect('/manager/'+ req.params.id)

}


}


module.exports.rules_post= async function(req,res){

    let chamaId = req.params.id


try{



let selectedRules = await chamaRulesModel.findOne({
chama:chamaId
});



let selectedChama = await chamaModel.findById(chamaId)

if(!selectedChama){

  return res.redirect('/manager/'+ chamaId + '/rules?error=access-denied');

}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.redirect('/manager/'+ req.params.id +'/rules?error=access-denied');
}

//get-the-data

let title = req.body.title.trim();

let description = req.body.description.trim();

let punishment = req.body.punishment.trim();

if(!title || !description || !punishment){
return res.redirect('/manager/'+ req.params.id +'/rules?error=empty fields ');
}

if(!selectedRules){
selectedRules = new chamaRulesModel({
chama:selectedChama._id,
rules:[]
})
}

selectedRules.rules.push({
    title:title,
    description:description,
    punishment:punishment
})

await selectedRules.save();

let  activeMembers = await members.find({
chama:chamaId,
status:'active'

})

let batchId = new mongoose.Types.ObjectId();

for(let member of activeMembers){

let isChairman = member.user.toString() === selectedChama.chairman.toString();

await notificationModel.create({
chama:chamaId,
recipient:member.user,
audience:isChairman ? 'chairman' : 'member',
title:'chama rules updated',
message:'The chairman has updated the chama rules. please review the latest rules.',
category:'rules',
batchId:batchId
})

}







return res.redirect('/manager/'+ req.params.id +'/rules?success=rule-added');





}




catch(err){
console.log(err);

return res.redirect('/manager/'+ req.params.id +'/rules?error=save-faileed');

}












}

module.exports.rulesUpdate=async function(req,res){

    let chamaId = req.params.id;

    
    let submittedRules = req.body.rules;

    try{
if(!Array.isArray(submittedRules)||submittedRules.length===0){

return res.redirect('/manager/'+ chamaId + '/rules?error=empty-fields');

}

let selectedChama = await chamaModel.findById(chamaId);

if(!selectedChama){

return res.redirect('/manager/'+ chamaId + '/rules?error=chama-not-found');

}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.redirect('/manager/'+ req.params.id +'/rules?error=access-denied');
}

let rulesData = await chamaRulesModel.findOne({
    chama:selectedChama._id
})

if(!rulesData){

    return res.redirect('/manager/'+ chamaId + '/rules?error=rules-not-found');
}

for(let rule of submittedRules){

    if(
!rule||
typeof rule.title !== 'string' ||
typeof rule.description !== 'string' ||
typeof rule.punishment !== 'string' ||
!rule.title.trim()||
!rule.description.trim()||
!rule.punishment.trim()
){

return res.redirect('/manager/'+ chamaId + '/rules?error=empty-fields');
}

}


for(let rule of submittedRules){

if(!rule.id || !rulesData.rules.id(rule.id))
return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-rule');

}

if(submittedRules.length !== rulesData.rules.length){
return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-rules');
}

let submittedIds = submittedRules.map(function(rule){

    return rule.id.toString();

})

if(new Set(submittedIds).size !== submittedIds.length){

return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-rules');

}

for(let rule of submittedRules){

    let existingRule = rulesData.rules.id(rule.id);

    if(!existingRule){
        return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-rules');
    }

    existingRule.title = rule.title.trim();
    existingRule.description = rule.description.trim();
    existingRule.punishment = rule.punishment.trim();
}




await rulesData.save();


let  activeMembers = await members.find({
chama:chamaId,
status:'active'

})

let batchId = new mongoose.Types.ObjectId();

for(let member of activeMembers){

let isChairman = member.user.toString() === selectedChama.chairman.toString();

await notificationModel.create({
chama:chamaId,
recipient:member.user,
audience:isChairman ? 'chairman' : 'member',
title:'chama rules updated',
message:'The chairman has updated the chama rules. please review the updated rules.',
category:'rules',
batchId:batchId
})

}

return res.redirect('/manager/'+ chamaId + '/rules?success=rules-updated');


    }
catch(err){
    console.log(err)

return res.redirect('/manager/'+ chamaId + '/rules?error=save-failed');

}






}


module.exports.delete_post = async function(req,res){

    let chamaId = req.params.id;

    let ruleId =req.params.ruleId;

    try{

    let selectedChama = await chamaModel.findById(chamaId);

    if(!selectedChama){
return res.redirect('/manager/'+ chamaId + '/rules?error=chama-not-found');
    }

    if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.redirect('/manager/'+ req.params.id +'/rules?error=access-denied');
}

let rulesData = await chamaRulesModel.findOne({
    chama:selectedChama._id
})

 if(!rulesData){
return res.redirect('/manager/'+ chamaId + '/rules?error=rules-not-found');
}

let selectedRule = rulesData.rules.id(ruleId);

 if(!selectedRule){
return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-rule');
}

rulesData.rules.pull(ruleId);

await rulesData.save();

let  activeMembers = await members.find({
chama:chamaId,
status:'active'

})

let batchId = new mongoose.Types.ObjectId();


for(let member of activeMembers){


let isChairman = member.user.toString() === selectedChama.chairman.toString();

await notificationModel.create({
chama:chamaId,
recipient:member.user,
audience:isChairman ? 'chairman':'member',
title:'chama rules updated',
message:'The chairman has updated the chama rules. please review the deleted rules.',
category:'rules',
batchId:batchId
})

}

 
return res.redirect('/manager/'+ chamaId + '/rules?success=rule-deleted');


    }
catch(err){

console.log(err)
return res.redirect('/manager/'+ chamaId + '/rules?error=delete-failed');


}



}

module.exports.memberRules_get = async function(req,res){
  let chamaId = req.params.id;
  let membershipId = req.params.membershipId

try{

    let selectedChama = await chamaModel.findById(chamaId).populate('chairman');

    if(!selectedChama){
        return res.status(404).send('chama not found')
    }

let membership = await members.findOne({
_id:membershipId,
chama:chamaId,
user:res.locals.user._id,
status:'active'
})



if(!membership){
        return res.status(404).send('user not found')
}

let rulesData = await  chamaRulesModel.findOne({
    chama:selectedChama._id
})


let totalMembers = await members.countDocuments({
chama:selectedChama._id,
status:'active'
})

return res.status(200).render('membersRulesPage',{
user:res.locals.user,
chama:selectedChama,
membership:membership,
rulesData:rulesData,
totalmembers:totalMembers,
portal:'member'

});



}
    catch(err){
console.log(err);
return res.redirect('/dashMember/'+ chamaId + '/memberPortal/' + membershipId);





    }

}

module.exports.changeChairman_post = async function(req,res){

let chamaId = req.params.id;
let  reason = req.body.reason ? req.body.reason.trim() : '';
if(reason.length > 300){
    return res.redirect('/manager/' + chamaId + 'rules?error=reason-too-long');
}



try{
let selectedChama = await chamaModel.findById(chamaId);

if(!selectedChama){
    return res.redirect('/manager/'+ chamaId + '/rules?error=chama-not-found');
}

let newMembership = await members.findOne({
_id:req.body.newChairman,
chama:chamaId,
status:'active'
}).populate('user');

if(!newMembership || !newMembership.user){
    return res.redirect('/manager/'+ chamaId + '/rules?error=invalid-member');
}

if(newMembership.user._id.toString() === selectedChama.chairman.toString()){
    return res.redirect('/manager/'+ chamaId + '/rules?error=same-chairman');
}

selectedChama.chairman = newMembership.user._id;

await selectedChama.save();

let activeMembers = await members.find({
    chama:chamaId,
    status:'active'
})

let batchId = new mongoose.Types.ObjectId();

for(let member of activeMembers){

let isNewChairman = member.user.toString() === newMembership.user._id.toString();

let isOldChairman = member.user.toString()=== res.locals.user._id.toString();

let message;

if(isNewChairman){
    message = 'You have been appointed as the new chairman of this chama.';
}else if (isOldChairman){
    message = 'The chairman position has been transferred. You are now an ordinary member.';
}
else{
    message='The chama chairman position has been transferred to' + newMembership.user.fullname + '.';
}

if(reason){
    message += 'reason:' + reason;
}

await notificationModel.create({
    chama:chamaId,
    batchId:batchId,
    recipient:member.user,
    audience:isNewChairman ? 'both' : 'member',
    title:'chairman position transferred',
    message:message,
    category:'membership'
})




}




 return res.redirect('/dashboard?success=chairman-transferred');


}
catch(err){

console.log(err)
return res.redirect('/manager/'+chamaId+'/rules');



}














}













































