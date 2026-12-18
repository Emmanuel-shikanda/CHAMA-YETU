let route = require('express');

let disputes = route();



let {routerProtection,checkUser} = require('../middleware/routerprotection');


let disputesController = require('../CHAMA-CONTROLLER/disputesController');

let chairmanOnly = require('../middleware/chairmanOnly');


disputes.get('/manager/:id/disputes',checkUser,chairmanOnly,routerProtection,disputesController.disputes_get);






module.exports = disputes;


























