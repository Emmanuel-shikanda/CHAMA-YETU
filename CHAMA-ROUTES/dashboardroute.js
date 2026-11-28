let Routes = require('express');

let dashboard = Routes();

let routerController = require('../CHAMA-CONTROLLER/dashboardcontroller');

let {routerProtection,checkUser} = require('../middleware/routerprotection');




dashboard.get('/dashboard',routerProtection,routerController.dashboard_get);

dashboard.post('/dashboard',routerController.dashboard_post);




module.exports=dashboard;



















