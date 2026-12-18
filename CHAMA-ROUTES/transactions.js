let Route = require('express');

let transactions = Route();

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let transactionsController = require('../CHAMA-CONTROLLER/transactionsController');

let chairmanOnly = require('../middleware/chairmanOnly');






transactions.get('/manager/:id/transactions',checkUser,routerProtection,chairmanOnly,transactionsController.transactions_get);
















module.exports=transactions;

