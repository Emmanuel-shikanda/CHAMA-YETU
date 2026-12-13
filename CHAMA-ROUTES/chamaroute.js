let Routes = require('express');

let chama = Routes();




let chamacontroller = require('../CHAMA-CONTROLLER/chamaController');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly');


chama.get('/manager/:id',routerProtection,checkUser,chairmanOnly,chamacontroller.chama_get);

chama.get('/manager/:id/portal',routerProtection,checkUser,chairmanOnly,chamacontroller.portal_get);





module.exports=chama;








