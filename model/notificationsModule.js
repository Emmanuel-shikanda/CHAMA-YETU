
let mongoose = require('mongoose');

let notificationSchema = new mongoose.Schema({

chama:{
type:mongoose.Schema.Types.ObjectId,
ref:'chamaModel',
required:false
},

batchId:{
type:mongoose.Schema.Types.ObjectId,
required:true
},

recipient:{
type:mongoose.Schema.Types.ObjectId,
ref:'user',
required:true

},

audience:{
    type:String,
    enum:['member','chairman','both'],
    default:'member',
    required:true
},

title:{
type:String,
required:true,
trim:true,
maxLength:80

},

message:{
type:String,
required:true,
trim:true,
maxLength:500

},

category:{
type:String,
required:true,
enum:['announcement','contribution','payout','system','rules','membership']
},

isRead:{
type:Boolean,
default:false
},

chairmanIsRead:{
type:Boolean,
default:false
}


},
{timestamps:true});



let notificationModel = new mongoose.model('notification',notificationSchema);

module.exports=notificationModel;








































