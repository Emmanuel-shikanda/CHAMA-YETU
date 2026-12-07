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


return res.status(200).render('rules',{
     user:res.locals.user,
     chama:selectedChama,
     totalmembers:totalmembers,
     rulesData:rulesData,
     success:req.query.success,
     error:req.query.error
     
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

await notificationModel.create({
chama:chamaId,
recipient:member.user,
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

await notificationModel.create({
chama:chamaId,
recipient:member.user,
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

await notificationModel.create({
chama:chamaId,
recipient:member.user,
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
















































