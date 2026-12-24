const mongoose=require("mongoose");


//schema for mongoose
const userSchhema=new mongoose.Schema({
  first_name: {
      type:String,
      required:true
   },
     last_name: {
      type:String,
      required:false
   },
     gender: {
      type:String,
      enum:["Male","Female"]
   },
     email:{
      type:String,
      required:true,
      unique:true
     },
     job_title: {
      type: String,
    }

},
    {timestamps:true}
   );
//create moodel
const User=mongoose.model('user',userSchhema);

module.exports=User;