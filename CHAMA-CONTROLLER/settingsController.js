let chamaModel = require('../model/chamaModel')

let members = require('../model/chamaMemberModel');

let notificationModel = require('../model/notificationsModule');

let mongoose = require('mongoose')

let fs = require('fs');

let path = require('path');

let crypto =require('crypto');




module.exports.settings_get=async function(req,res){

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



return res.status(200).render('settings',{
     user:res.locals.user,
     chama:selectedChama,
     totalmembers:totalmembers,
     success:req.query.success,
     error:req.query.error
    })


}
catch(err){

console.log(err)

return res.redirect('/manager/'+ req.params.id)

}


}



module.exports.settings_post=async function(req,res){

try{

    let chamaId = req.params.id;

    let selectedChama = await chamaModel.findById(chamaId);

    if(!selectedChama){
   return res.redirect('/manager/'+ chamaId + '/settings?error=chama-not-found');
    }

    //if-logged-in-user-is-a-chairman

    if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){

  return res.redirect('/manager/'+ chamaId + '/settings?error=access-denied');

    }

    let name = req.body.name.trim();

    console.log(`Name  ${req.body.name}`)

    console.log(`Name  ${name.length}`)


    let namePattern = /^[A-Za-z0-9]+(?:[ '&-][A-Za-z0-9]+)*$/;

    if(name.length < 3 || name.length > 50 ){
   return res.redirect('/manager/'+ chamaId + '/settings?error=invalid-name');

    }

    if(!namePattern.test(name) ){
   return res.redirect('/manager/'+ chamaId + '/settings?error=invalid-name-format');
    }

    //remember previous path

let oldImage =  selectedChama.coverImage;

let oldName = selectedChama.chamaName;

let oldDescripion = selectedChama.description;




    if(req.file){
selectedChama.coverImage='/uploads/chamaCovers/'+ req.file.filename;
    }

    selectedChama.chamaName = name;

    selectedChama.description =req.body.description;

    let nameChanged = oldName!== name;

    let descriptionChanged = oldDescripion!== req.body.description;

    let imageChanged = !! req.file;

    let chamaDetailesChanged = nameChanged || descriptionChanged || imageChanged;

    await selectedChama.save();

    let changeDetailes =[];

    if(nameChanged){
     changeDetailes.push(
        `Chama name changed from "${oldName}" to "${name}".`
     );
    }

    if(descriptionChanged){
     changeDetailes.push(
        `Chama description changed from "${oldDescripion}" to "${req.body.description}".`
     );
    }

    if(imageChanged){
     changeDetailes.push(
        `The chama cover picture has been changed`
     );
    }

    if(chamaDetailesChanged){
let  activeMembers = await members.find({
chama:chamaId,
status:'active'

})

let batchId = new mongoose.Types.ObjectId();

let notificationMessage = 'the chairman has updated your chama details:\n\n' + changeDetailes.join('\n');



for(let member of activeMembers){

await notificationModel.create({
chama:chamaId,
recipient:member.user,
title:'chama detailes updated',
message:notificationMessage,
category:'system',
batchId:batchId
})

}


}

















//delete previous file


if (req.file && oldImage && oldImage.startsWith('/uploads/chamaCovers/')) {

    let oldImagePath = path.join(
        __dirname,
        '../public',
        oldImage.replace(/^\//, '')
    );

    fs.unlink(oldImagePath, function(err) {
        if (err) {
            console.log('Old image deletion failed:', err);
        }
    });

}



return res.redirect('/manager/'+ chamaId +'/settings?success=changes-saved')

}

catch(err){

console.log(err);

return res.redirect('/manager/'+ req.params.id +'/settings?error=save-failed');


}



}



module.exports.delete_cover =  async function(req,res){

try{

    let selectedChama = await chamaModel.findById(req.params.id);

    if(!selectedChama){

return res.redirect('/manager/'+ req.params.id +'/settings?error=chama-not-found');

    }

    //if-not-admin-deny-access

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.redirect('/manager/'+ req.params.id +'/settings?error=access-denied');
}

//prevent-deleteing-custom-image

if(!selectedChama.coverImage || !selectedChama.coverImage.startsWith('/uploads/chamaCovers')){
return res.redirect('/manager/'+ req.params.id +'/settings?error=no-custom-image');
}

//image-path-for-deleting-in-folder

let imagePath = path.join(__dirname,'../public',selectedChama.coverImage.replace(/^\//,''));

//deleting-and-saving-file


fs.unlink(imagePath,async function(err){

if(err){
console.log(err);

return res.redirect('/manager/'+ req.params.id +'/settings?error=deleting file failed');

}

selectedChama.coverImage = '';

await selectedChama.save();

return res.redirect('/manager/'+ req.params.id +'/settings?success=image-deleted');


})


}
catch(err){

console.log(err);
 return res.redirect('/manager/'+ req.params.id +'/settings?error=deleting file failed');   


}



}



module.exports.regenerate_code = async function(req,res){

    try{

let selectedChama = await chamaModel.findById(req.params.id);

  if(!selectedChama){
return res.status(404).json({
  success:false,
  message:'chama not found .'
});
}

if(selectedChama.chairman.toString() !== res.locals.user._id.toString()){
return res.status(403).json({
  success:false,
  message:'you are not allowed to generate to regenerate this code.'
});
}

let newcode ;

do{

newcode = crypto.randomBytes(3).toString('hex').toUpperCase();


}
while(await chamaModel.findOne({joinCode:newcode}));

let oldCode = selectedChama.joinCode;



selectedChama.joinCode=newcode;

await selectedChama.save();

let notificationMessage = `the chairman has changed the chama join code from "${oldCode}" to "${newcode}".`;

let  activeMembers = await members.find({
chama:selectedChama._id,
status:'active'

})

let batchId = new mongoose.Types.ObjectId();

for(let member of activeMembers){

await notificationModel.create({
chama:selectedChama._id,
recipient:member.user,
title:'chama join code updated',
message:notificationMessage,
category:'system',
batchId:batchId
})

}


return res.status(200).json({
  success:true,
  message:'join code regenerated successfully',
  newcode:selectedChama.joinCode
});


}
    catch(err){


return res.status(500).json({
  success:false,
  message:'something went wrong .'
});




}



}



module.exports.editCycle_Post = async function(req,res){

try{
let chamaId = req.params.id;

let maxSlotsPerMember = Number(req.body.maxSlotsPerMember);

if(!Number.isInteger(maxSlotsPerMember) || maxSlotsPerMember < 1 || maxSlotsPerMember > 5){
            return res.redirect('/manager/' + chamaId + '/settings?error=invalid-slots');
}

await chamaModel.findByIdAndUpdate(chamaId, {
    maxSlotsPerMember: maxSlotsPerMember
})



return res.redirect('/manager/' + chamaId + '/settings?success=changes-saved');


}
catch(err){

    console.log(err);


    return res.redirect('/manager/' + req.params.id + '/settings?error=save-failed');



}

}




























