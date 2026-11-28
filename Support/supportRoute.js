let Route = require('express');

let support = Route();

let supportController = require('../CHAMA-CONTROLLER/support');


support.post('/support',supportController.support_post);

support.get('/support',supportController.support_get)



module.exports=support;











































