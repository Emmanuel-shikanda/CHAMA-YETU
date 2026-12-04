let Route = require('express');

let notifications = Route();

let upload = require('../middleware/profileUpload');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let notificationController = require('../CHAMA-CONTROLLER/notificationController');



notifications.get('/manager/:id/notification',checkUser,routerProtection,notificationController.notifications_get);














module.exports=notifications;
