let Route = require('express');

let contributions = Route();

let contributionsController = require('../CHAMA-CONTROLLER/contributionsController');


let {routerProtection,checkUser} = require('../middleware/routerprotection');


contributions.get('/manager/:id/contributions',routerProtection,checkUser,contributionsController.contributions_get);



contributions.post('/contributions',contributionsController.contributions_post);







module.exports=contributions;


























