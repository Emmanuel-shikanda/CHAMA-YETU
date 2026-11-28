
let User = require('../model/user');

const mongoose = require('mongoose');

const validator = required('validator')


const chamaSchema = new mongoose.Schema({
chamaName:{
    type:String,
    required:true,
    trim:true
},
type:{
type:String,
required:true,
enum:['merry-go-round']
},

description:{
    type:String,
    required:true,
    trim:true,
},

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:'User',
required:true

},

chairman:{
type:mongoose.Schema.Types.ObjectId,
ref:'User',
required:true
},

contributionAmount:{
type:Number,
required:true,
min:50
},

frequency:{
    type:String,
    required:true,
    enum:['daily','weekly','monthly']
},
maxMembers:{
    type:Number,
    required:true,
    min:3
},
maxSlotsPerMember:{
type:Number,
required:true,
min:1,
max:5,
default:1
},
startDate:{
type:Date,
required:true,
},
payoutOrder:{
    type:String,
    required:true,
    default:'joinig-order',
    enum:['fixed','random','joining-order']
},
status:{
type:String,
enum:['setup','active','completed','suspended'],
default:'setup'
},
membershipOpen:{
    type:Boolean,
    default:true
},
joinCode:{
type:String,
required:true,
unique:true,
uppercase:true,
trim:true,
},





},{timestamps:true});


const chamaModel = mongoose.model('chamaModel',chamaSchema);




module.exports=chamaModel;














































