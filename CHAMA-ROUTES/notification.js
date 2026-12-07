let Route = require('express');

let notifications = Route();


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let notificationController = require('../CHAMA-CONTROLLER/notificationController');



notifications.get('/manager/:id/notification',checkUser,routerProtection,notificationController.notifications_get);



notifications.post('/manager/:id/notification',checkUser,routerProtection,notificationController.notifications_post);


notifications.post('/manager/:id/notification/delete/:notificationId',checkUser,routerProtection,notificationController.notifications_delete);



notifications.post('/manager/:id/notification/read/:notificationId',checkUser,routerProtection,notificationController.markasread_post)

notifications.post('/manager/:id/notification/all-read',checkUser,routerProtection,notificationController.allread_post);





module.exports=notifications;
