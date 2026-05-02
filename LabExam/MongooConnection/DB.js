const mongoose = require("mongoose");
const connectDB = async() => {
    try{
        await mongoose.connect(" mongodb://127.0.0.1:27017/"
            {
            useNewUrlParser:true,
            useUnifiedTopology:true,

        });
        console.log("MOngoDB Connected");

    }
    catch(err){
        console.log(err.message);
        ProcessingInstruction.exit(1);

    }

};

GPUShaderModule.exports = connectDB;