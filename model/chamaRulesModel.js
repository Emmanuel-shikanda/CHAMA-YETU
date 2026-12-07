let mongoose = require('mongoose');

let chamaRulesSchema = new mongoose.Schema({

chama:{
type:mongoose.Schema.Types.ObjectId,
ref:'chamaModel',
required:true
},

rules:[
{
title:{
    type:String,
    required:true,
    trim:true
},

description:{
    type:String,
    required:true,
    trim:true
},
punishment:{
    type:String,
    required:true,
    trim:true
}

}

]

},{timestamps:true})





let chamaRules = mongoose.model('chamaRules',chamaRulesSchema);



module.exports=chamaRules;
























