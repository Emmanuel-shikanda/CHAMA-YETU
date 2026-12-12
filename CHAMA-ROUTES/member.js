let Route = require('express');

let members = Route();

let membercontroller = require('../CHAMA-CONTROLLER/memberController');



let {routerProtection,checkUser} = require('../middleware/routerprotection');


members.get('/manager/:id/members', routerProtection, checkUser, membercontroller.dashboard_get);

members.post('/member',membercontroller.dashboard_post);

members.post('/manager/:id/members/:memberId/approve',routerProtection, checkUser,membercontroller.approveMember_post);

members.post('/manager/:id/members/:memberId/deny',routerProtection, checkUser,membercontroller.denyMemeber_post);

members.get('/joinDeclined/:membershipId',routerProtection, checkUser,membercontroller.deniedMembership_get);

members.get('/manager/:id/viewMember/:membershipId', routerProtection, checkUser, membercontroller.viewMembership_get);

members.post('/manager/:id/members/:membershipId/suspend', routerProtection, checkUser, membercontroller.suspendPost);

members.post('/manager/:id/members/:membershipId/restore',routerProtection, checkUser, membercontroller.reactivateMember);

members.get('/suspended/:id/:membershipId',routerProtection, checkUser, membercontroller.suspended_get);

members.post('/manager/:id/members/:membershipId/block', routerProtection, checkUser, membercontroller.blockPost);

members.post('/manager/:id/members/:membershipId/unblock', routerProtection, checkUser, membercontroller.unblockPost);

members.get('/blocked/:id/:membershipId', routerProtection, checkUser, membercontroller.blocked_get);







module.exports=members;

















