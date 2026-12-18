let Route = require('express');

let notifications = Route();


let {routerProtection,checkUser} = require('../middleware/routerprotection');

let notificationController = require('../CHAMA-CONTROLLER/notificationController');

let chamaModel = require('../model/chamaModel');

let actiiveMemberOnly = require('../middleware/activeMember');

async function chairmanOnly(req,res,next){
try{

    let chama = await chamaModel.findById(req.params.id);

    if(!chama){
        return res.status(404).send('chama not found')
    }

    if(String(chama.chairman) !== String(res.locals.user._id)){
        return res.status(403).send('access denied')
    }

    next();


}
catch(err){

console.log(err)
return res.status(500).send('unable to verify')


}



}



notifications.get('/manager/:id/notification',checkUser,routerProtection,chairmanOnly,notificationController.notifications_get);

notifications.get('/manager/:id/member-notifications',checkUser,routerProtection,notificationController.memberNotifictions_get);

notifications.get('/dashMember/:id/memberPortal/:membershipId/notifications',checkUser,routerProtection,actiiveMemberOnly,notificationController.memberNotifictions_get);

notifications.post('/manager/:id/notification',checkUser,routerProtection,checkUser,notificationController.notifications_post);

notifications.post('/manager/:id/notification/delete/:notificationId',checkUser,routerProtection,chairmanOnly,notificationController.notifications_delete);

notifications.post('/manager/:id/member-notifications/read/all-read',checkUser,routerProtection,notificationController.allread_post);

notifications.post('/manager/:id/notification/all-read',checkUser,routerProtection,notificationController.allread_post);

notifications.post('/manager/:id/notification/read/:notificationId',checkUser,routerProtection,notificationController.markasread_post)

notifications.post('/manager/:id/member-notifications/read/:notificationId',checkUser,routerProtection,notificationController.markasread_post);












module.exports=notifications;
