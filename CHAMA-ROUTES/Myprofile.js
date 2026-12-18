let Route = require('express');

let Myprofile = Route();

let upload = require('../middleware/profileUpload');

let chairmanOnly = require('../middleware/chairmanOnly');


let {routerProtection} = require('../middleware/routerprotection');

let activeMemberOnly = require('../middleware/activeMember')



let myProfileController  =  require('../CHAMA-CONTROLLER/Myprofile');


Myprofile.get('/manager/:id/profile',routerProtection,chairmanOnly,myProfileController.myProfile_get);

Myprofile.get('/dashMember/:id/memberPortal/:membershipId/profile',routerProtection,activeMemberOnly,myProfileController.myProfile_get);


function handleProfileUpload(req,res,next){
    //mutler-expects-one-upload

upload.single('photo')(req,res,function(err){

if(err){



   if(req.params.membershipId){
  
return res.redirect('/dashMember/'+req.params.id+'/memberPortal/'+ req.params.membershipId +'/profile?error='+encodeURIComponent(err.message))
}
else{
  

return res.redirect('/manager/'+ req.params.id+"/profile?error="+encodeURIComponent(err.message));
}



}

next();



});







}


Myprofile.post('/manager/:id/profile',routerProtection,chairmanOnly,handleProfileUpload,myProfileController.myProfile_post);

Myprofile.post('/dashMember/:id/memberPortal/:membershipId/profile',routerProtection,activeMemberOnly,handleProfileUpload,myProfileController.myProfile_post);


Myprofile.post('/manager/:id/profile/remove-photo',routerProtection,chairmanOnly,myProfileController.removeProfilephoto_post);


Myprofile.post('/dashMember/:id/memberPortal/:membershipId/profile/remove-photo',routerProtection,activeMemberOnly,myProfileController.removeProfilephoto_post);


Myprofile.post('/manager/:id/profile/change-password',routerProtection,chairmanOnly,myProfileController.changePassword_post);

Myprofile.post('/dashMember/:id/memberPortal/:membershipId/profile/change-password',routerProtection,activeMemberOnly,myProfileController.changePassword_post);












module.exports=Myprofile;



























































