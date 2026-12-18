let Route = require('express');

let members = Route();

let membercontroller = require('../CHAMA-CONTROLLER/memberController');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly')


members.get('/manager/:id/members', routerProtection, checkUser,chairmanOnly,membercontroller.dashboard_get);

members.post('/member',membercontroller.dashboard_post);

members.post('/manager/:id/members/:memberId/approve',routerProtection, checkUser,chairmanOnly,membercontroller.approveMember_post);

members.post('/manager/:id/members/:memberId/deny',routerProtection, checkUser,chairmanOnly,membercontroller.denyMemeber_post);

members.get('/joinDeclined/:membershipId',routerProtection,checkUser,membercontroller.deniedMembership_get);

members.get('/manager/:id/viewMember/:membershipId', routerProtection, checkUser,chairmanOnly,membercontroller.viewMembership_get);

members.post('/manager/:id/members/:membershipId/suspend', routerProtection, checkUser,chairmanOnly, membercontroller.suspendPost);

members.post('/manager/:id/members/:membershipId/restore',routerProtection, checkUser,chairmanOnly, membercontroller.reactivateMember);

members.get('/suspended/:id/:membershipId',routerProtection, checkUser, membercontroller.suspended_get);

members.post('/manager/:id/members/:membershipId/block', routerProtection, checkUser,chairmanOnly, membercontroller.blockPost);

members.post('/manager/:id/members/:membershipId/unblock', routerProtection, checkUser,chairmanOnly, membercontroller.unblockPost);

members.get('/blocked/:id/:membershipId', routerProtection, checkUser, membercontroller.blocked_get);


members.get('/dashMember/:id/memberPortal/:membershipId/fellow-members', routerProtection, checkUser,membercontroller.fellowMembers)




module.exports=members;

















