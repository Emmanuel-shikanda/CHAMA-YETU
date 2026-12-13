let Route = require('express');

let MyPayout = Route();

let upload = require('../middleware/profileUpload');


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly')



let myPayoutsController =  require('../CHAMA-CONTROLLER/myPayoutsController');


MyPayout.get('/manager/:id/payouts',routerProtection,checkUser,chairmanOnly,myPayoutsController.myPayouts_get);





module.exports=MyPayout;
