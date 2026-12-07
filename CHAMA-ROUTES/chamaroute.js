let Routes = require('express');

let chama = Routes();

let unreadNotifications = require('../middleware/unreadNotifications')




let chamacontroller = require('../CHAMA-CONTROLLER/chamaController');

let {routerProtection,checkUser} = require('../middleware/routerprotection');


chama.get('/manager/:id',routerProtection,checkUser,chamacontroller.chama_get);

chama.get('/manager/:id/portal',routerProtection,checkUser,chamacontroller.portal_get);





module.exports=chama;








