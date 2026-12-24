const fs=require('fs')

function logReqRes(filename){
  //  console.log(`Hey at middleware2..moving to middleware3,also my username is ${req.myname}`);
  return(req,res,next)=>{fs.appendFile(filename,`\n${Date.now()}:${req.ip}:${req.method}:${req.path}`,(err,data)=>{
        next()
    })
};

};

module.exports={logReqRes};