const allowedfields=['first_name','last_name','email','gender','job_title']

function validatecreateuser(req,res,next){
    const {first_name,last_name,email,gender,job_title}=req.body||{};

    //check if missing fields
    if(!first_name||!last_name||!gender||!email||!job_title){
       return  res.status(400).json({status:"Validation failed",message:"All fields(first_name,last_name,email,gender,job_title) are required"});
    }
    //email check
    if(email && !email.includes('@')){
        return res.status(400).json({
            status:"validation failed",
            message:"Please provide a valid email"
        });
    }

    next()
}

function validateupdateuser(req,res,next){
    const update_body=req.body||{};
    //reject empty update
    if(update_body.length===0){
        return res.status(400).json({status:"Validation failed",message:"Please provide atleast one field to update"})
    }
    //prevent overwriting user id or unknown fields
    const keys=Object.keys(update_body);
    const invalidfields=keys.filter((key)=>!allowedfields.includes(key.trim()));
    if(invalidfields.length>0){
        return res.status(400).json({
            status:"Validation failed",
            message:`You need to patch only valid fields \n invalid fields:${invalidfields.join(", ")}.Allowed fields: ${allowedfields.join(", ")}.`
        });
    }
    if(update_body.email && !update_body.email.includes('@')){
        return res.status(400).json({
            status:"validation failed",
            message:"Please provide a valid email"
        });
    }
    next()

};

module.exports={validatecreateuser,validateupdateuser};