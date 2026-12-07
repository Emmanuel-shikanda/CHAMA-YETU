let route = require('express');

let dashMember = route();



let dashMemeberController = require('../CHAMA-CONTROLLER/dashMemberController');



let {routerProtection,checkUser} = require('../middleware/routerprotection');




dashMember.get('/dashMember',routerProtection,checkUser,dashMemeberController.dashMemebr_get)











module.exports=dashMember





























