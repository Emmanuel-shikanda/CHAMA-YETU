let mongoose = require('mongoose');

let paymentSchema = new mongoose.Schema({
    contribution:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'contributions',
        required:true
    },
    member:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'members',
        required:true
    },
    amount:{
        type:Number,
        requred:true,
        min:1
    },
    phoneNumber:{
type:String,
requird:true
    },
    checkoutRequestID:{
        type:String,
        unique:true,
        sparse:true,
    },
    mpesaRecieptNumber:{
        type:String,
        default:null
    },
    status:{
        type:String,
        enum:['pending','processing','success','failed'],
        default:'pending'
    },
    resultDescription:{
        type:String,
        default:null
    }


},
{timestamps:true}
);

let paymentModel = mongoose.model('payments',paymentSchema);

module.exports = paymentModel;

























