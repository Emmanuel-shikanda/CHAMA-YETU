let Route = require('express');

let Myprofile = Route();

let upload = require('../middleware/profileUpload');


let {routerProtection,checkUser} = require('../middleware/routerprotection');



let myProfileController  =  require('../CHAMA-CONTROLLER/Myprofile');


Myprofile.get('/manager/:id/profile',routerProtection,checkUser,myProfileController.myProfile_get);


function handleProfileUpload(req,res,next){
    //mutler-expects-one-upload

upload.single('photo')(req,res,function(err){

if(err){

return res.redirect('/manager/'+ req.params.id+"/profile?error="+encodeURIComponent(err.message));

}

next();



});







}




Myprofile.post('/manager/:id/profile',routerProtection,checkUser,handleProfileUpload,myProfileController.myProfile_post);


Myprofile.post('/manager/:id/profile/remove-photo',routerProtection,checkUser,upload.single('photo'),myProfileController.removeProfilephoto_post);


Myprofile.post('/manager/:id/profile/change-password',routerProtection,checkUser,myProfileController.changePassword_post)












module.exports=Myprofile;



























































