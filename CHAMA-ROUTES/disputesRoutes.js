let route = require('express');

let disputes = route();



let {routerProtection,checkUser} = require('../middleware/routerprotection');


let disputesController = require('../CHAMA-CONTROLLER/disputesController');



disputes.get('/manager/:id/disputes',checkUser,routerProtection,disputesController.disputes_get);






module.exports = disputes;


























