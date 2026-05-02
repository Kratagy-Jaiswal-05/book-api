const mongoose = require("monogoose");
const UrlSchema = new mongoose.Schema({
    originaurl:{
        type:String,
        required:true,
        
    },
    shortId:{
         type:String,
        required:true,
        unique:true,

    },
    
})