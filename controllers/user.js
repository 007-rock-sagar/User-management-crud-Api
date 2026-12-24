const User=require("../models/users.js")

async function handleGetAllUsers(req, res) {
  try {
    const allusers = await User.find({});
    return res.json(allusers);
  } catch (err) {
    console.error("GET /api/users Error:", err);
    return res.status(500).json({ error: err.message });
  }
}

async function handleGetUserById(req,res){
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
}

async function handleUpdateUserById(req,res){
    const body=req.body
    const id=req.params.id
    console.log("Body",body)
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
}


async function handleDeleteUserById(req,res){
    
    const id =req.params.id;
    
    try{
       const deletebody=await User.findByIdAndDelete(id);
       if(!deletebody){
          return res.status(404).json({error:`invalid_id ${id}`});
       }
    
           return res.json({
      status: "User deleted successfully",
      id: deletebody._id,
      name: `${deletebody.first_name} ${deletebody.last_name}`,
    }); 
    }
    
    
    catch(err){
       return res.status(500).json({error:"Failed to fetch users"});
    }
}

async function handleCreateNewUser(req,res){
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
}

module.exports={
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
}