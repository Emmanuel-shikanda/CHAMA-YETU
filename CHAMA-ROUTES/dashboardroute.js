let Routes = require('express');

let dashboard = Routes();

let routerController = require('../CHAMA-CONTROLLER/dashboardcontroller');

let {routerProtection,checkUser} = require('../middleware/routerprotection');




dashboard.get('/dashboard',routerProtection,checkUser,routerController.dashboard_get);



dashboard.post('/dashboard',routerProtection,checkUser,routerController.dashboard_post);




module.exports=dashboard;



















