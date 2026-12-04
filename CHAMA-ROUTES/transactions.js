let Route = require('express');

let transactions = Route();

let upload = require('../middleware/profileUpload');

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let transactionsController = require('../CHAMA-CONTROLLER/transactionsController');








transactions.get('/manager/:id/transactions',checkUser,routerProtection,transactionsController.transactions_get);
















module.exports=transactions;

