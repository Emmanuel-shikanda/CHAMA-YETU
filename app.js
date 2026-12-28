let express = require('express');

let cookieParser = require('cookie-parser')

let {checkUser} = require('./middleware/routerprotection');

let maincontroller= require('./CHAMA-CONTROLLER/maincontroller');

let currentChama=require('./middleware/currentChama');

let members = require('./CHAMA-ROUTES/member');

let contributions = require('./CHAMA-ROUTES/contributions');

let payouts = require('./CHAMA-ROUTES/payouts');

let settings = require('./CHAMA-ROUTES/settings');

let notifications = require('./CHAMA-ROUTES/notification');

let transactions = require('./CHAMA-ROUTES/transactions');

let unreadNotifications = require('./middleware/unreadNotifications');

let dashMember=require('./CHAMA-ROUTES/dashMember');

let joincode = require('./CHAMA-ROUTES/joincodeRoute');

let disputes = require('./CHAMA-ROUTES/disputesRoutes');

let cycle = require('./CHAMA-ROUTES/cycleroute');




require('dns').setServers(['8.8.8.8', '8.8.4.4']);


//.env file connection

require("dotenv").config();

let app = express();

//data-base

const mongoose = require('mongoose');

//data-base-connection

mongoose.connect(process.env.MONGO_URI)
.then(function(){
console.log('database-connected');

require('./cycleScheduler');

let PORT = process.env.PORT || 3000;

app.listen(PORT,function(){
console.log(`connected to port : ${PORT}`);
})

})
.catch(function(err){

console.log(`mongodb connection failed :${err.message}`)

})


//autentication-module

let auth = require('./Authentication/user');

let support=require('./Support/supportRoute');

const chairMan = require('./CHAMA-ROUTES/chairmanRoutes');

const dashboardrouter= require('./CHAMA-ROUTES/dashboardroute');

const chamaroute = require('./CHAMA-ROUTES/chamaroute');

const Myprofile = require('./CHAMA-ROUTES/Myprofile');

const rules = require('./CHAMA-ROUTES/rules')

//view-engines

app.set('view engine','ejs');

//static pages

app.use(express.static('public'));

//form-reciveing

app.use(express.urlencoded({extended:true}));

//json-file-reading

app.use(express.json());

app.use(cookieParser())

app.use(checkUser);

app.use('/manager/:id',currentChama);

app.use('/dashMember/:id',currentChama);

app.use('/dashMember/:id',unreadNotifications);

app.use('/manager/:id',unreadNotifications);

app.use(dashMember);

app.use(auth);


app.use(support);

app.use(chairMan);

app.use(dashboardrouter);

app.use(chamaroute);

app.use(members);

app.use(contributions);

app.use(Myprofile);

app.use(payouts);

app.use(settings);

app.use(rules);

app.use(notifications);

app.use(transactions);


app.use(joincode);

app.use(disputes);

app.use(cycle);



maincontroller(app);


































































































































































