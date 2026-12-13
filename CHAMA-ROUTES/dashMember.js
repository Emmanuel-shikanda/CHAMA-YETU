let route = require('express');

let dashMember = route();

let activeMemberOnly = require('../middleware/activeMember')

let dashMemeberController = require('../CHAMA-CONTROLLER/dashMemberController');



let {routerProtection,checkUser} = require('../middleware/routerprotection');




dashMember.get('/dashMember/:id/memberPortal/:membershipId',routerProtection,checkUser,activeMemberOnly,dashMemeberController.dashMemebr_get);











module.exports=dashMember





























