let Routes = require('express');

let dashboard = Routes();

let upload = require('../middleware/chamaCoverUpload');

let routerController = require('../CHAMA-CONTROLLER/dashboardcontroller');

let {routerProtection,checkUser} = require('../middleware/routerprotection');




dashboard.get('/dashboard',routerProtection,checkUser,routerController.dashboard_get);



dashboard.post('/dashboard',routerProtection,checkUser,upload.single('coverImage'),routerController.dashboard_post);




module.exports=dashboard;



















