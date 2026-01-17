import mongoose from "mongoose";
import { required } from "zod/mini";

const memberSchema = mongoose.Schema({
    "name":{
        type:String,
        required:true,
    },
    "userId":{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true},
    "Type":{
        type:String,
        enum:['basic','gold','platinum'],
        default:'basic',
    },
    
},{
    timestamps:true
});

export default mongoose.model('Member',memberSchema)