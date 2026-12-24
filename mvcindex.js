const express=require("express");
//1.
const {connectmongodb}=require("./connections.js")

//const {user}=require("./models/users.js")

//2. middleware
const {logReqRes}=require("./middlewares/index.js")

//router
const userRouter=require('./routes/user.js');



const app=express();
const PORT=8000;

//connect
connectmongodb("mongodb://127.0.0.1:27017/user-management-api");

//middleware plugin

app.use(express.urlencoded({extended:false}));
app.use(logReqRes("log.txt"))

//routes
app.use("/api/users",userRouter)
app.listen(PORT,()=>console.log(`Server Started at PORT ${PORT} `))