let Route = require('express');

let contributions = Route();

let contributionsController = require('../CHAMA-CONTROLLER/contributionsController');


let {routerProtection,checkUser} = require('../middleware/routerprotection');


let chairmanOnly = require('../middleware/chairmanOnly')


contributions.get('/manager/:id/contributions',routerProtection,checkUser,chairmanOnly,contributionsController.contributions_get);



contributions.post('/contributions',contributionsController.contributions_post);







module.exports=contributions;


























