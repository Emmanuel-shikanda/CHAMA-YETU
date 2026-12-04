let Route = require('express');

let settings = Route();



let upload = require('../middleware/chamaCoverUpload');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let settingsController = require('../CHAMA-CONTROLLER/settingsController');





settings.get('/manager/:id/settings',checkUser,routerProtection,settingsController.settings_get);


settings.post('/manager/:id/settings',checkUser,routerProtection,upload.single('cover'),settingsController.settings_post);













module.exports=settings;








































