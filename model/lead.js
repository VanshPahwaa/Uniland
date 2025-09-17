const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    phone: {
        type: Number, required: true,
        min: 1000000000,
        max: 9999999999
    },
    email: { type: String, required: true },
    message: { type: String },
    time: {
        type: new mongoose.Schema({
            hour: { type: Number, min: 1, max: 12, required: true },
            minute: { type: Number, min: 0, max: 59, required: true },
            meridiem: { type: String, enum: ["AM", "PM"], required: true }
        })
    },
    mode: { type: String, required:true, enum: ["online", "offline"] },
    purpose:{type:String,required:true,enum:["Tour","Query"]},
    leadType: { type: String,required:true, enum: ["general", "agent", "property"] },
    assigned:{type:mongoose.Types.ObjectId,default:null,ref:"User"},
    approved:{type:Boolean,required:true,default:false},
    leadStatus:{type:String,required:true,default:"pending",enum:["pending","closed","active"]}
})

const Lead=mongoose.model("Lead",leadSchema)

module.exports=Lead;