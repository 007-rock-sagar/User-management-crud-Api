const mongoose=require("mongoose");

async function connectmongodb(url){
    return mongoose
      .connect(url)
      .then(() => console.log("MongoDB Connected"))
      .catch((err) => console.log("Mongo Error", err));   
}

module.exports={connectmongodb,
};