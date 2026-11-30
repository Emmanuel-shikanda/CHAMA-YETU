let Route = require('express');

let members = Route();

let membercontroller = require('../CHAMA-CONTROLLER/memberController')



let {routerProtection,checkUser} = require('../middleware/routerprotection');


members.get('/manager/:id/members', routerProtection, checkUser, membercontroller.dashboard_get);

members.post('/member',membercontroller.dashboard_post);





module.exports=members;

















