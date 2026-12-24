const express=require("express");
//create a router to be used in routing
const router=express.Router();
//validators
const {validateupdateuser, validatecreateuser}=require("../middlewares/validators.js");

//import 
const {handleGetAllUsers,handleGetUserById,handleUpdateUserById,handleDeleteUserById,handleCreateNewUser}=require("../controllers/user.js")

//Routes

//  //render html page
// router.get("/",async(req,res)=>{
//     /*
//     <ul>
//        <li>SAgar</li>
//     */
//    /*
//    const html=`
//    <ul>
//     ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
//     </ul>
//    `
//    res.send(html)
//    */
//    //mongo fetch
   

//     try{
//       const allusers=await User.find({});
//       const html=`
//    <ul>
//       ${allusers.map((user) => `<li>${user.first_name} - ${user.email}</li>`).join("")}

//     </ul>
//    `
//    return res.send(html)
//    }
//    catch(err){
//       return res.status(500).json({error:"Failed to fetch users"})
//    }
//  });
 
//1. all users
router.get("/",handleGetAllUsers)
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
router
 .route("/:id")
 .get(handleGetUserById)
 .patch(validateupdateuser,handleUpdateUserById)
 .delete(handleDeleteUserById)
  //3.post
router.post("/",validatecreateuser,handleCreateNewUser)

 module.exports=router;