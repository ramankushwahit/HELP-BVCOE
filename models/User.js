import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({

fullname : {
    type : String,
    require : true
},

email : {
    type : String,
    require : true,
    unique : true
},

password : {
    type : String,
    require : true
},

Phonenumber : {
    type : Number,
    require : true
},

role:{
    type:String,
    enum : ["student" , "admin"  ],
    required:true
 },

profilepic : {
    type : String,
},

  reports:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Items"
    }],

    friends:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }]


}, {timestamps : true});


export const User = mongoose.model('User' , UserSchema);