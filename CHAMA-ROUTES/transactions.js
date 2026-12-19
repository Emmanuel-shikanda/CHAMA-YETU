let Route = require('express');

let transactions = Route();

let {routerProtection,checkUser} = require('../middleware/routerprotection');

let transactionsController = require('../CHAMA-CONTROLLER/transactionsController');

let chairmanOnly = require('../middleware/chairmanOnly');

let activemembers = require('../middleware/activeMember')






transactions.get('/manager/:id/transactions',checkUser,routerProtection,chairmanOnly,transactionsController.transactions_get);

transactions.get('/dashmember/:id/memberPortal/:membershipId/transactions',checkUser,routerProtection,activemembers,transactionsController.membertransactions_get);

















module.exports=transactions;

