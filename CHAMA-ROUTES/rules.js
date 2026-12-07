let Route = require('express');

let Rules = Route();

let upload = require('../middleware/profileUpload');


let {routerProtection,checkUser} = require('../middleware/routerprotection');



let rulesController =  require('../CHAMA-CONTROLLER/rulesController');


Rules.get('/manager/:id/rules',routerProtection,checkUser,rulesController.rules_get);


Rules.post('/manager/:id/rules',routerProtection,checkUser,rulesController.rules_post);


Rules.post('/manager/:id/rules/update',routerProtection,checkUser,rulesController.rulesUpdate);

Rules.post('/manager/:id/rules/:ruleId/delete',routerProtection,checkUser,rulesController.delete_post);






module.exports=Rules;


















































