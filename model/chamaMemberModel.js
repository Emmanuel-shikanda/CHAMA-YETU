let mongoose = require('mongoose');

let chamaMemberSchema = new mongoose.Schema({

user:{
type:mongoose.Schema.Types.ObjectId,
ref:'user',
required:true,
},

chama:{
type:mongoose.Schema.Types.ObjectId,
ref:'chamaModel',
required:true
},

status:{
type:String,
enum:['pending','active','suspended','exited','blocked'],
default:'active'
},
suspensionReason:{
    type:String,
    enum:['not-selected','other',null],
    default:null
},
memberNumber:{
type:Number,
required:true
},
requestedSlots:{
    type:Number,
    required:true,
    min:1
},

joinedAt:{
type:Date,
default:Date.now

},
},

{
    timestamps:true
});

//prevent-dublicating-members 

chamaMemberSchema.index(
{user:1,chama:1},
{unique:true}
)



const members = mongoose.model('members',chamaMemberSchema);

module.exports=members


















































