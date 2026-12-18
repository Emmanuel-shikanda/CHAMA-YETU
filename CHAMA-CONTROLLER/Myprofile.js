let User = require('../model/user');

let chamaModel = require('../model/chamaModel');

let mongoose = require('mongoose');

let notificationModel = require('../model/notificationsModule');


let fs = require('fs');

let path = require('path');

const chamaMemberModel = require('../model/chamaMemberModel');

let bcrypt = require('bcrypt');



module.exports.myProfile_get=async function(req,res){
try{

let chamaId = req.params.id;

let selectedChama = await chamaModel.findById(chamaId);

if(!selectedChama){
return res.status(404).send('chama-not-found')
}

//find-memebership
let membership;

if(req.params.membershipId){

membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:res.locals.user._id,
chama:req.params.id,
status:'active'
})

if(!membership){
  return res.status(403).send('access denied')
}


}else{
membership = await chamaMemberModel.findOne({
user:res.locals.user._id,
chama:req.params.id
})


}


let isMemberPortal = req.params.membershipId ? true : false;

let profilePage = isMemberPortal ? 'membersProfilePage' : 'Myprofile';


return res.status(200).render(profilePage,{
     user:res.locals.user,
     chama:selectedChama,
     membership:membership,
     portal: req.params.membershipId ? 'member' : 'chairman',
     message:req.query.message || null,
     messageType:req.query.error ? 'error': req.query.message ? 'success' : null
    })


}
catch(err){

    console.log(err);

return res.status(500).send('errro occured');


}


}


module.exports.myProfile_post=async function(req,res){

try{

let userId = res.locals.user._id;

let currentUser = await User.findById(userId);

if(!currentUser){
    return res.status(404).send('user not found');
}

let selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
    return res.status(404).send('chama not found');
}

let membership;

if(req.params.membershipId){

membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:res.locals.user._id,
chama:req.params.id,
status:'active'
})

if(!membership){
  return res.status(403).send('access denied')
}


}else{
membership = await chamaMemberModel.findOne({
user:res.locals.user._id,
chama:req.params.id
})


}



//profile-changes

let fullName = req.body.fullName.trim();

let email = req.body.email.trim().toLowerCase();

let phone = req.body.phone.trim()

//duplicate-email-error-while-ignoring-logged-in-user

let existingEmail = await User.findOne({
    email:email,
    _id:{$ne: userId}
})

//duplicate-phone-number

let existingphone = await User.findOne({
    phonenumber:phone,
    _id:{$ne: userId}

})



if(existingEmail){

let profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

return res.status(400).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'Email used already exist',
  messageType:'error'
})

}

if(existingphone){
  let profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

return res.status(400).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'phone number already exist',
  messageType:'error',
})

}




let oldPhoto = currentUser.profilePicture;

let oldName = currentUser.fullname;

let oldEmail = currentUser.email;

let oldPhone = currentUser.phonenumber;

let photo = req.file;

let nameChanged = oldName!==fullName;

let emailChanged = oldEmail !== email;

let phoneChanged = oldPhone !== phone;

let  photoChanged = !!photo ;


let  profileChanged = nameChanged || emailChanged || phoneChanged || photoChanged;

let changeDetailes = [];

if(nameChanged){
     changeDetailes.push(
        `your profile name changed from "${oldName}" to "${fullName}".`
     );
}

if(emailChanged){
     changeDetailes.push(
        `email address changed from "${oldEmail}" to "${email}".`
     );
  }

if(phoneChanged){
     changeDetailes.push(
        `phone number changed from "${oldPhone}" to "${phone}".`
     );
  }

if(photoChanged){
     changeDetailes.push(
        `profile picture changed`
     );
  }




let profilePicture = currentUser.profilePicture;

//user-photo-remains

if(photo){
profilePicture='/uploads/profile-picture/'+photo.filename
}


await User.findByIdAndUpdate(userId,{
fullname:fullName,
email:email,
phonenumber:phone,
profilePicture:profilePicture
});

if(profileChanged){

  let batchId = new mongoose.Types.ObjectId();


let notificationMessage = 'your profile has been updated.';

await notificationModel.create({
chama:selectedChama._id,
recipient:userId,
audience:req.params.membershipId ? 'member': 'chairman',
title:'profile updated',
message:notificationMessage,
category:'system',
batchId:batchId

})


}


//delete-previous-photo-when-user-updates-photo

if(photo && oldPhoto && oldPhoto.startsWith('/uploads/profile-picture/')){

   
    let oldPhotoPath = path.join(__dirname,'..','public',oldPhoto);

     console.log(oldPhotoPath);

    fs.unlink(oldPhotoPath,function(err){

        if(err){
console.log(`delete error :`+err)
        }
    })



}






if(req.params.membershipId){
  
return res.redirect('/dashMember/'+req.params.id+'/memberPortal/'+ req.params.membershipId +'/profile?message=profile updated successfully')
}
else{
  
return res.redirect('/manager/'+req.params.id+'/profile?message=profile updated successfully')
}



}
catch(err){

console.log(err);

if(err.code===11000){

let userId = res.locals.user._id;

let selectedChama = await chamaModel.findById(req.params.id);

let membership;

if(req.params.membershipId){

membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:userId,
chama:req.params.id,
status:'active',
})

if(!membership){
  return res.status(403).send('access denied')
}


}else{
membership = await chamaMemberModel.findOne({
user:userId,
chama:req.params.id
})


}


let profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';


return res.status(400).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'email or phonenumber used already exists',
  messageType:'error',
})

}

let userId = res.locals.user._id;

let selectedChama = await chamaModel.findById(req.params.id);

let membership = await chamaMemberModel.findOne({
    user:userId,
    chama:req.params.id
})

let profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

return res.status(500).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  message:'Something went wrong please try again',
  messageType:'error'
})



}

}


module.exports.removeProfilephoto_post= async function(req,res){

    let userId = res.locals.user._id;

try{

   let membership;

   if(req.params.membershipId){
   membership = await chamaMemberModel.findOne({
   _id:req.params.membershipId,
   user:userId,
   chama:req.params.id,
   status:'active'
   })

   if(!membership){
    return res.status(403).send('access denied');
   }

   }

let selectedChama = await chamaModel.findById(req.params.id);

 if(!selectedChama){
    return res.status(404).send('chama not found');
   }


    let currentUser = await User.findById(userId);

     if(!currentUser){
    return res.status(403).send('user not found');
   }
    
    let oldPhoto = currentUser.profilePicture;

    currentUser.profilePicture ='';

    await currentUser.save();

    //delete-oldProfile-photo

    if(oldPhoto && oldPhoto.startsWith('/uploads/profile-picture/')){

    let oldPhotoPath = path.join(__dirname,'..','public',oldPhoto);

    fs.unlink(oldPhotoPath,function(err){
    
        if(err){
            console.log(`delete error ${err}`)
        }


    })


    }


    if(req.params.membershipId){
  
return res.redirect('/dashMember/'+req.params.id+'/memberPortal/'+ req.params.membershipId +'/profile?message=profile photo removed successfully')
}
else{
  
return res.redirect('/manager/'+ req.params.id +'/profile?message=profile photo removed successfully');
}


}
catch(err){

console.log(err);

let profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

let selectedChama = await chamaModel.findById(req.params.id);

let membership;

if(req.params.membershipId){

membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:userId,
chama:req.params.id,
status:'active',
})


}else{
membership = await chamaMemberModel.findOne({
user:userId,
chama:req.params.id
})


}


return res.status(500).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'something went wrong pliz try again',
  messageType:'error',
})

}



}



module.exports.changePassword_post = async function(req,res){

    let userId = res.locals.user._id;
    let profilePage;
    let selectedChama;
    let membership;

try{

  selectedChama = await chamaModel.findById(req.params.id);

if(!selectedChama){
  return res.status(404).send('chama not found')
}



if(req.params.membershipId){

membership = await chamaMemberModel.findOne({
_id:req.params.membershipId,
user:userId,
chama:req.params.id,
status:'active'

});

if(!membership){
  return res.status(403).send('access denied');
}


}else{
membership = await chamaMemberModel.findOne({
  user:userId,
  chama:req.params.id
})

}

 profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

//form-body-from-the-user

let currentPassword = req.body.currentPassword;

let newPassword = req.body.newPassword;

let confirmPassword = req.body.confirmPassword;

let user = await User.findById(userId);


let passwordMatch = await bcrypt.compare(currentPassword,user.password);

if(!passwordMatch){
return res.status(400).render(profilePage,{
  user:user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'your current password is incorrect',
  messageType:'error',
})


}


if(newPassword!==confirmPassword){
return res.status(400).render(profilePage,{
  user:user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'your new passwords do not match',
  messageType:'error',
})


}

//password-is-hashed-automatically

user.password=newPassword;

await user.save();

  if(req.params.membershipId){
  
return res.redirect('/dashMember/'+req.params.id+'/memberPortal/'+ req.params.membershipId +'/profile?message=password changed successfully')
}
else{
  
return res.redirect('/manager/'+ req.params.id +'/profile?message=password changed successfully');
}




}
catch(err){

console.log(err);
 profilePage = req.params.membershipId ? 'membersProfilePage' : 'Myprofile';

return res.status(500).render(profilePage,{
  user:res.locals.user,
  chama:selectedChama,
  membership:membership,
  portal:req.params.membershipId ? 'member' : 'chairman',
  message:'something went wrong pliz try again',
  messageType:'error',
})



}


}


















