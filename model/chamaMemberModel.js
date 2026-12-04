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
enum:['pending','active','suspended','exited'],
default:'active'
},

memberNumber:{
type:Number,
required:true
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


















































