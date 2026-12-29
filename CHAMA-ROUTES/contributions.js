let Route = require('express');

let contributions = Route();

let contributionsController = require('../CHAMA-CONTROLLER/contributionsController');

let activeMembers = require('../middleware/activeMember')


let {routerProtection,checkUser} = require('../middleware/routerprotection');


let chairmanOnly = require('../middleware/chairmanOnly')


contributions.get('/manager/:id/contributions',routerProtection,checkUser,chairmanOnly,contributionsController.contributions_get);



contributions.post('/contributions',routerProtection,checkUser,contributionsController.contributions_post);



contributions.get('/dashMember/:id/memberPortal/:membershipId/contributions',routerProtection,checkUser,activeMembers,contributionsController.membercontributions_get)


contributions.post('/payments/callback',contributionsController.payment_callback);



module.exports=contributions;


























