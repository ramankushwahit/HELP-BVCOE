import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
    type: {
         type : String,
         enum : ['lost' , 'found'],
         required : true           
    },
    
    itemname : {
        type : String,
        require: true
    },

    description : {
         type : String,
    },
    
    location : {
        type : String,
    },

    image : {
        type : String,
    },

    foundOn:{
        type:String,
        required:true
    },
    
    contact : {
          type : String,
          required : true
    },

    reportStatus : {
        type : String,
        enum : ['LOST' , 'FOUND' , 'RESOLVED']
    },

    reportedBy : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
     
}, {timestamps: true})

export const Items = mongoose.model('Items', ItemSchema);

