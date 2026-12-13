let Routes = require('express');

let chairMan = Routes();


let chairmancontroller = require('../CHAMA-CONTROLLER/chairmancontroller');

let {routerProtection,checkUser} = require('../middleware/routerprotection');


chairMan.get('/manager',routerProtection,checkUser,chairmancontroller.chairman_get);





module.exports=chairMan















