const mongoose=require('mongoose')
const connectDb=async()=>{
    try{
   let data=await mongoose.connect(process.env.MONGO_URI)
   console.log("Connected to Database")
    }
    catch(err){
        console.log(err,"Failed to connect with mongodb")
    }
}
module.exports=connectDb;