let route = require('express');

let cycle = route();


let {routerProtection} = require('../middleware/routerprotection');

let chairmanOnly = require('../middleware/chairmanOnly');

let cycleController = require('../CHAMA-CONTROLLER/cycleController');





cycle.get('/manager/:id/cycles',routerProtection,chairmanOnly,cycleController.cycles_get);

cycle.post('/manager/:id/cycles',routerProtection,chairmanOnly,cycleController.createCycle_Post);








module.exports=cycle
























