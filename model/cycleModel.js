let mongoose = require('mongoose');

let cycleSchema = new mongoose.Schema({
chama:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'chamaModel',
    required:true
},
cycleNumber:{
    type:Number,
    required:true
},
name:{
    type:String,
    required:true,
    trim:true,
    maxLength:80
},
contributionAmount:{
    type:Number,
    required:true,
    min:1
},
frequency:{
    type:String,
    enum:['daily','weekly','biweekly',"monthly"],
    required: true
},
excludedDays:{
    type:[String],
    enum:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
    default:[]
},
startDate:{
    type:Date,
    required:true
},
endDate:{
    type:Date,
    default:null
},
members:[{
member:{
type:mongoose.Schema.Types.ObjectId,
ref:'members',
required:true
},

slots:{
type:Number,
required:true,
min:1
}


}],
status:{
    type:String,
    enum:['draft','ready','active','completed'],
    default:'ready'
},
currentRound:{
    type:Number,
    default:0,
    min:0
},

rounds:[{

roundNumber:{
    type:Number,
    required:true
},
member:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'members',
    required:true
},
scheduledDate:{
    type:Date,
    required:true
},
status:{
    type:String,
    enum:['upcoming','current','completed'],
    default:'upcoming'
}

}],

totalRounds:{
    type:Number,
    required:true,
    min:1
}
},

{timestamps:true})



let cyclemodel = mongoose.model('cyclemodel',cycleSchema);


module.exports=cyclemodel;




































