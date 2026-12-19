let Route = require('express');

let MyPayout = Route();


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly');

let activeMmebers = require('../middleware/activeMember')



let myPayoutsController =  require('../CHAMA-CONTROLLER/myPayoutsController');


MyPayout.get('/manager/:id/payouts',routerProtection,checkUser,chairmanOnly,myPayoutsController.myPayouts_get);



MyPayout.get('/dashMember/:id/memberPortal/:membersId/myPayouts',routerProtection,checkUser,activeMmebers,myPayoutsController.membersPayouts_get);







module.exports=MyPayout;
