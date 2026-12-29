let mongoose = require ('mongoose');

let contributionSchema = new mongoose.Schema({

    chama:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'chamaModel',
        requird:true
    },

    cycle:{
          type:mongoose.Schema.Types.ObjectId,
        ref:'cyclesModel',
        requird:true
    },
    member:{
         type:mongoose.Schema.Types.ObjectId,
        ref:'members',
        requird:true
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

let contributionModel = mongoose.model('contribution',contributionSchema);

module.exports = contributionModel ;












































