let route = require('express');

let cycle = route();


let {routerProtection} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly');

let cycleController = require('../CHAMA-CONTROLLER/cycleController');





cycle.get('/manager/:id/cycles',routerProtection,chairmanOnly,cycleController.cycles_get);



cycle.post('/manager/:id/cycles',routerProtection,chairmanOnly,cycleController.createCycle_Post);




cycle.post('/manager/:id/cycles/:number/start-cycle',routerProtection,chairmanOnly,cycleController.startCycle_Post);


cycle.post('/manager/:id/cycles/:number/delete-cycle',routerProtection,chairmanOnly,cycleController.deleteCycle_post);










module.exports=cycle
























