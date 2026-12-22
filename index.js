const express=require("express");
const users=require("./database.json")
const fs=require("fs")
//import middleware
const {middleware1,middleware2,middleware3}=require("./middlewares/logger")
//import validator middlewares
const {validatecreateuse,validateupdateuser, validatecreateuser}=require("./middlewares/validators.js");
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
//Routes
//1. all users
 app.get("/api/users",(req,resp)=>{
    //resp.send(users)
    //or
    return resp.json(users);
 })
 //render html page
 app.get("/users",(req,res)=>{
    /*
    <ul>
       <li>SAgar</li>
    */
   const html=`
   <ul>
    ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
    </ul>
   `
   res.send(html)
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
 .get((req,res)=>{
    const id=Number(req.params.id)
    const user=users.find((user)=>user.id===id);
    if(!user){
        return resp.status(404).json({error:"user not found"});
    }
    return resp.json(user)
 })
 .patch(validateupdateuser,(req,res)=>{
    //Edit user with id 
    const body=req.body
    const id=Number(req.params.id)
    console.log("Body",body)
    const useridx=users.findIndex((user)=>user.id===id);
    if(useridx===-1)return res.status(404).json({status:"user not found"});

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
    
 })
 .delete((req,res)=>{
  //delete
  const id=Number(req.params.id);
  const useridx=users.findIndex((user)=>user.id===id);
  if(useridx===-1)return res.status(404).json({status:"not found "})
    //remove fro array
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
   
 })
  //3.post
 app.post("/api/users",validatecreateuser,(req,res)=>{
    //create new user
    const body=req.body//all things sent by user is stored in req.body
    console.log("Body",body)//we need too use middleware
    users.push({id:users.length+1,...body});
    fs.writeFile("./database.json",JSON.stringify(users),(err,data)=>{
        return res.json({status:`successfully added user ${body.first_name}+${body.last_name}+with user id ${users.length}`});
    })
   
 })
app.listen(PORT,()=>console.log(`Server Started at PORT ${PORT} `))