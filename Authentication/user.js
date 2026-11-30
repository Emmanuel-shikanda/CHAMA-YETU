let Routes = require('express');

let auth = Routes();

let authController = require('../CHAMA-CONTROLLER/user');



auth.get('/register',authController.register_get);

auth.post('/register',authController.register_post);





auth.get('/login',authController.login_get);

auth.post('/login',authController.login_post);


auth.post('/signout',authController.signout_post)



auth.get('/forgotpassword',authController.forgotpassword_get);

auth.post('/forgotpassword',authController.forgotpassword_post);



auth.get('/verify/:token',authController.verify_get);

auth.get('/verify',authController.verify_page);


auth.post('/verify',authController.verify_post);








module.exports=auth;



































