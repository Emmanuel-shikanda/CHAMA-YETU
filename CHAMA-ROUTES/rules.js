let Route = require('express');

let Rules = Route();


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly');

let activeMemberOnly = require('../middleware/activeMember');



let rulesController =  require('../CHAMA-CONTROLLER/rulesController');


Rules.get('/manager/:id/rules',routerProtection,checkUser,chairmanOnly,rulesController.rules_get);


Rules.post('/manager/:id/rules',routerProtection,checkUser,chairmanOnly,rulesController.rules_post);


Rules.post('/manager/:id/rules/update',routerProtection,checkUser,chairmanOnly,rulesController.rulesUpdate);


Rules.post('/manager/:id/rules/:ruleId/delete',routerProtection,checkUser,chairmanOnly,rulesController.delete_post);

//members-only

Rules.get('/dashMember/:id/memberPortal/:membershipId/rules',routerProtection,checkUser,activeMemberOnly,rulesController.memberRules_get);



Rules.post('/manager/:id/rules/change-chairman',routerProtection,checkUser,chairmanOnly,rulesController.changeChairman_post);



module.exports=Rules;


















































