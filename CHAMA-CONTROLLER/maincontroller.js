const { render } = require("ejs");

let {routerProtection,checkUser} = require('../middleware/routerprotection');


module.exports=function(app){

app.get('/',function(req,res){
res.render('home');
})

app.get('/payouts',function(req,res){
res.render('payouts');
})











}
















