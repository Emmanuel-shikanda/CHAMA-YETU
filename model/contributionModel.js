let mongoose = require ('mongoose');

let contributionSchema = new mongoose.Schema({

    chama:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'chamaModel',
        required:true
    },

    cycle:{
          type:mongoose.Schema.Types.ObjectId,
        ref:'cyclemodel',
        required:true
    },
    member:{
         type:mongoose.Schema.Types.ObjectId,
        ref:'members',
        required:true
    },
    roundNumber:{
        type:Number,
        required:true
    },
   amountDue:{
    type:Number,
    required:true,
    min:1
   },
   amountPaid:{
     type:Number,
    default:0,
    min:0
   },
   balance:{
    type:Number,
    required:true,
    min:0
   },
   status:{
    type:String,
    enum:['pending','partial','paid','overdue'],
    default:'pending'
   }


},
{timestamps:true}
)

let contributionModel = mongoose.model('contributions',contributionSchema);

module.exports = contributionModel ;












































