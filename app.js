let express = require('express');

let cookieParser = require('cookie-parser')

let {routerProtection,checkUser} = require('./middleware/routerprotection');

let maincontroller= require('./CHAMA-CONTROLLER/maincontroller');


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

//view-engines

app.set('view engine','ejs');

//static pages

app.use(express.static('public'));

//form-reciveing

app.use(express.urlencoded({extended:true}));

//json-file-reading

app.use(express.json());

app.use(cookieParser())

app.use(checkUser)

app.use(auth);

app.use(support);

app.use(chairMan);

app.use(dashboardrouter)

maincontroller(app);


































































































































































