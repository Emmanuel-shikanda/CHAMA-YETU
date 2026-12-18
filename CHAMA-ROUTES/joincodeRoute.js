let Route = require('express');

let joincode = Route();



let {routerProtection} = require('../middleware/routerprotection');

let dashboardController = require('../CHAMA-CONTROLLER/dashboardcontroller');


joincode.get('/joincodePending/:membershipId',routerProtection,dashboardController.joincodePending_get);



joincode.post('/join-chama',routerProtection,dashboardController.joincodePending_Post);




joincode.post('/join/cancel/:membershipId',routerProtection,dashboardController.joinpending_cancel);











module.exports=joincode
































