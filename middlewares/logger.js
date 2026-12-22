const fs=require('fs')
function middleware1(req,res,next){
    console.log("Hey at middleware1..moving to middleware2");
    req.myname="Sagar";//this will be available at every next middleware and route
    next()
}
function middleware2(req,res,next){
    console.log(`Hey at middleware2..moving to middleware3,also my username is ${req.myname}`);
    fs.appendFile("log.txt",`\n${Date.now()}:${req.ip}:${req.method}:${req.path}`,(err,data)=>{
        next()
    })

};
function middleware3(req,res,next){
    console.log("Hey at middleware3..moving to routing");
    //return res.json({wait:"Pending at middleware 3"})
    next()
}
module.exports={middleware1,middleware2,middleware3};