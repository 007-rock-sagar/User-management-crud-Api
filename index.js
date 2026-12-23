const express=require("express");
const users=require("./database.json")
const fs=require("fs")
//import middleware
const {middleware1,middleware2,middleware3}=require("./middlewares/logger")
//import validator middlewares
const {validatecreateuse,validateupdateuser, validatecreateuser}=require("./middlewares/validators.js");
//import mongoose package
const mongoose=require("mongoose");
const { timeStamp } = require("console");


const app=express();
const PORT=8000;
//middleware--plugin  
//this plugin converts the requested data  into a json obj
app.use(express.urlencoded({extended:false}));
//middleware 2
app.use(middleware1)
//middleware 3
app.use(middleware2)
app.use(middleware3)


//connectc mongoose
mongoose
  .connect("mongodb://127.0.0.1:27017/user-management-api")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("Mongo Error", err));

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




//Routes
//1. all users
 app.get("/api/users",async(req,resp)=>{
    //resp.send(users)
    //or
    //resp.setHeader("myname","SAGAR Kr.");
    //always set custom headers name with X
    resp.setHeader("X_myname","Sagar kr");

    console.log(req.headers)
    //databse.jsaon data return
    // return resp.json(users);
    //mongo db data return 
   const allusers=await User.find({});
   try{
      return resp.json(allusers);
   }
   catch(err){
      return resp.status(500).json({error:"Failed to fetch users"})
   }
 })
 //render html page
 app.get("/users",async(req,res)=>{
    /*
    <ul>
       <li>SAgar</li>
    */
   /*
   const html=`
   <ul>
    ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
    </ul>
   `
   res.send(html)
   */
   //mongo fetch
   

    try{
      const allusers=await User.find({});
      const html=`
   <ul>
      ${allusers.map((user) => `<li>${user.first_name} - ${user.email}</li>`).join("")}

    </ul>
   `
   return res.send(html)
   }
   catch(err){
      return res.status(500).json({error:"Failed to fetch users"})
   }
 })

 //2. individual users
//  app.get("/api/users/:id",(req,resp)=>{
//     const id=Number(req.params.id)
//     const user=users.find((user)=>user.id===id);
//     if(!user){
//         return resp.status(404).json({error:"user not found"});
//     }
//     return resp.json(user)
//  })
//  //3.post
//  app.post("/api/users",(req,res)=>{
//     //create new user
//     return res.json({status:"pending"});
//  })
//  //4.patch
//   app.get("/api/users/:id",(req,res)=>{
//     //Edit user with id 
//     return res.json({status:"pending"});
//  })
//  //5.delete
//   app.get("/api/users/:id",(req,res)=>{
//     //delete
//     return res.json({status:"pending"});
//  })
// ;
 //we can commbine those which have same param using app.route
 app
 .route("/api/users/:id")
 .get(async(req,res)=>{
    //const id=Number(req.params.id)
   
    /*const user=users.find((user)=>user.id===id);
    if(!user){
        return res.status(404).json({error:"user not found"});
    }

    return res.json(user)
    */
   //fetch from mongo
    const id=req.params.id
  
    try{
        const userbody=await User.findById(id)
       if(!userbody){
      return res.status(404).json({status:`user: ${id} not found`});
    }
    return res.json(userbody);
    }
catch(err){
   return res.status(400).json({error:"Invalid user ID orFailed to fetch users"})
}
 })
 .patch(validateupdateuser,async(req,res)=>{
    //Edit user with id 
    const body=req.body
    const id=req.params.id
    console.log("Body",body)
    //const useridx=users.findIndex((user)=>user.id===id);
   // if(useridx===-1)return res.status(404).json({status:"user not found"});

    //mongodb feed 
    try{
    const update_user=await User.findByIdAndUpdate(id,body,{
      new:true,
      runValidators:true
    });
    if(!update_user){
      return res.status(404).json({status:"user not found"});
    }
    return res.json({status:"User updated succesfully ",user:update_user});
   }
   catch(err){
      return res.status(400).json({
         status:"update failed",
         message:err.message
      });
   }
    
/*
    //merge exisiting user fields with updated fields
    users[useridx]={...users[useridx],...body,id};

    fs.writeFile("./database.json",JSON.stringify(users,null,2),(err)=>{
        if (err) {
      return res.status(500).json({ status: "Failed to update user" });
    }
     return res.json({
      status: "User updated successfully",
      user: users[useridx],
    });
    })
    */
 })
 .delete(async(req,res)=>{
  //delete fom  database.json
  /*
  const id=Number(req.params.id);
  const useridx=users.findIndex((user)=>user.id===id);
  if(useridx===-1)return res.status(404).json({status:"not found "})
    //remove from database.json array
    const deletedUser = users[useridx];
     users.splice(useridx,1)
     fs.writeFile("./database.json",JSON.stringify(users,null,2),(err)=>{
        if(err)return res.status(500).json({status:"Failed to delete user"})
      return res.json({
  status: "User deleted successfully",
  id: deletedUser.id,
  name: `${deletedUser.first_name} ${deletedUser.last_name}`,
});     


     })
*/
   //mongo delete

const id =req.params.id;

try{
   const deletebody=await User.findByIdAndDelete(id);
   if(!deletebody){
      return res.status(404).json({error:`invalid_id ${id}`});
   }

       return res.json({
  status: "User deleted successfully",
  id: deletebody.id,
  name: `${deletebody.first_name} ${deletebody.last_name}`,
}); 
}


catch(err){
   return res.status(500).json({error:"Failed to fetch users"});
}
 })
  //3.post
 app.post("/api/users",validatecreateuser,async(req,res)=>{
    //create new user
    const body=req.body//all things sent by user is stored in req.body
    console.log("Body",body);//we need too use middleware
   
    //feed in mongo db
     try{ const newuser= await User.create({
      first_name:body.first_name,
      last_name:body.last_name,
      gender:body.gender,
      email:body.email,
      job_title:body.job_title
    });
    console.log("NewUser:", newuser);

    return res.status(201).json({
      status: `successfully added user ${newuser.first_name} ${newuser.last_name}`,
      id: newuser._id})
   }
   catch(err){
        // MongoDB duplicate key error code
    if (err.code === 11000) {
      return res.status(409).json({
        status: "Duplicate email",
        message: "A user with this email already exists.",
      });
   }
       return res.status(400).json({
      status: "Validation failed",
      message: err.message,
    });
    
   }
    
  //feed in local database.json
    users.push({id:users.length+1,...body});
    fs.writeFile("./database.json",JSON.stringify(users),(err,data)=>{
        return res.status(201).json({status:`successfully added user ${body.first_name}+${body.last_name}+with user id ${users.length}`});
    });

 
   
 })
app.listen(PORT,()=>console.log(`Server Started at PORT ${PORT} `))