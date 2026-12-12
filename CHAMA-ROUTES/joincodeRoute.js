let Route = require('express');

let joincode = Route();

let upload = require('../middleware/profileUpload');


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let dashboardController = require('../CHAMA-CONTROLLER/dashboardcontroller');


joincode.get('/joincodePending/:membershipId',routerProtection,checkUser,dashboardController.joincodePending_get);



joincode.post('/join-chama',routerProtection,checkUser,dashboardController.joincodePending_Post);




joincode.post('/join/cancel/:membershipId',routerProtection,checkUser,dashboardController.joinpending_cancel);











module.exports=joincode
































