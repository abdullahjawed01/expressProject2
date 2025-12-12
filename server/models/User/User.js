import mongoose from "mongoose";

let userSchema = await mongoose.Schema({
    fullName:{
        require:true,
        type:String,
        trim:true
    },
    age:{
        require:true,
        type:Number,
    },
    email:{
        require:true,
        unique:true,
        type:String,
        trim:true
    },
    phone:{
        require:true,
        type:String,
        unique:true,
        trim:true
    },
    password:{
        require:true,
        type:String,
        trim:true
    },
    isActive:{
        default:true,
        type:Boolean,
    },
    isVerified:{
        email:{
            default:false,
            type:Boolean},
        phone:{
            default:false,
            type:Boolean
        },
    },
    isVerifiedToken:{
        email:{
            default:null,
            type:String},
        phone:{
            default:null,
            type:String
        } ,
},
},
{
    timestamps:true
}
)

let userModel =  await mongoose.model("User",userSchema)

export default userModel