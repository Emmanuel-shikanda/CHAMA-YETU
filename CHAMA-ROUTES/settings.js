let Route = require('express');

let settings = Route();



let upload = require('../middleware/chamaCoverUpload');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let settingsController = require('../CHAMA-CONTROLLER/settingsController');

let chairmanOnly = require('../middleware/chairmanOnly');





settings.get('/manager/:id/settings',checkUser,routerProtection,chairmanOnly,settingsController.settings_get);


settings.post('/manager/:id/settings',checkUser,routerProtection,chairmanOnly,upload.single('cover'),settingsController.settings_post);


settings.post('/manager/:id/settings/delete',checkUser,routerProtection,chairmanOnly,settingsController.delete_cover);


settings.post('/manager/:id/settings/regeneratenewcode',checkUser,routerProtection,chairmanOnly,settingsController.regenerate_code);

settings.post('/manager/:id/settings/editCyle',checkUser,routerProtection,chairmanOnly,settingsController.editCycle_Post);













module.exports=settings;








































