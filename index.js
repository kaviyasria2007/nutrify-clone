const express= require('express');
const mongoose=require('mongoose');
const bcrypt= require('bcrypt');
const jwt=require('jsonwebtoken');
const userModel=require('./models/userSchema')
const foodModel=require('./models/foodSchema')
const trackModel=require('./models/trackSchema')
require('dotenv').config();
const helmet = require('helmet')
const limiter=require('express-rate-limit')
const cors = require('cors')
//creating a server
const app=express();
app.use(express.json())  //built in middleware provided by exp to avoid chunk by chunk data nd everything
// app.use(middleware)
app.use(helmet())
app.use(cors())
const rateLimit=limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"Please try after 5 minutes"
})
app.use("/login",rateLimit)
app.use("/register",rateLimit)
//MiddleWare
function middleware(req,res,next){
        let auth=req.headers.authorization
        if(!auth){
            res.status(401).send({"message":"Unauthorized user"})
        }
        else{
            let token = auth.split(" ")[1];
            if(!token){
            res.status(401).send({"message":"Unauthorized User"})
            }
            else{
                jwt.verify(token,process.env.secret_key,(err,success)=>{
                    if(success){
                        req.user=success;
                        console.log(success)
                        next()
                    }
                    else{
                        res.status(401).send({"message":"Invalid token"})
                    }
                })
            }
        }
}
//Auth Middleware
function AuthMiddleware(req,res,next){
        if(req.user.role!="Admin"){
            res.status(401).send("Only Admins are allowed")
        }
        else{
            next()
        }

}




//Register Endpoiint

app.post('/register',(req,res)=>{
 let userData=req.body;
 try{
    bcrypt.hash(userData.password,10,async(err,hpass)=>{
        if(hpass){
            userData.password=hpass;
             let data =await userModel.create(userData)
            res.status(201).send({"message":" User Created successfully"})
        }
    })
 //let data =await userModel.create(userData)
 //res.status(201).send({"message":" User Created successfully"})
 }
 catch(err){
    console.log(err);
 }
})




//Login Endpoint
app.post("/login",async(req,res)=>{
    let userData=req.body;
    try{
        let data=await userModel.findOne({email:userData.email})
        if(!data){
            res.send({"message":"User Not Found"})
        }
        else{
            bcrypt.compare(userData.password,data.password,(err,success)=>{
                if(success){
                    jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_key,(err,token)=>{
                        if(token){
                            res.send({"message":"User login success",
                                "Token":token})
                        }
                        else{
                            res.send({"message":"Token Not Generated"})
                        }
                    })
                }
                else{
                    res.send({"message":"Incorrect Password"})
                }
            })
        }
    }
    catch(err){
        console.log(err);
    }
})

app.post("/addnewFood",middleware,AuthMiddleware,async(req,res)=>{
    let userData=req.body;
    try{
        let data = await foodModel.create(userData);
        res.status(200).send({"message":"Food added successfully"})
    }
    catch(err){
         res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
    }

})
//Foods Endpoint
app.get("/foods",middleware,async(req,res)=>{
    try{
        let data=await foodModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err)
    }
})


//Searching a specific food item
app.get("/foods/:name",middleware,async (req,res)=>{
   let userFood=req.params.name
   try{
    let data=await foodModel.find({name:{$regex:userFood,$options:'i'}})    //ignoring case sensitivity and showing all the matching patterns
    if(!data){
        res.status(404).send({"message":"Food Item Not Found"}) //promise related errors will be there in try
    }
    else{
    res.status(200).send(data)      //catch is the one which handles the server error
    }
   }
   catch(err){
        res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
   }
})


//user Adding food data into track 
app.post("/addtracks",middleware,async(req,res)=>{
    let userData=req.body;
    try{
        let data=await trackModel.create(userData);
        res.status(201).send({"message":"Food item added to your track"})
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
    }
})
//tracking all the food items
app.get("/mytrack/:id",middleware,async(req,res)=>{
   let id=req.params.id;
   try{
let data = await trackModel.find({userId:id})
    .populate("foodId");

res.status(200).send(data);
   }
   catch(err){
    res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
   }
})

app.get("/mytrack/:id/:date",middleware,async(req,res)=>{
    let id=req.params.id
   let [year, month, day] = req.params.date.split("-");

let stringDate = `${Number(day)}/${Number(month)}/${year}`;
  
    try{
        let data=await trackModel.find({userId:id,date:stringDate}).populate("userId").populate("foodId");
        res.status(200).send(data)
        
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to load"})
        console.log(err)

    }
})
//Users Endpoint
app.get("/users",middleware,AuthMiddleware,async(req,res)=>{
    try{
        let data = await userModel.find()
        res.status(200).send(data)
        }
        catch{
            res.status(500).send({"message":"Server Failed to load"})
            console.log(err)
        }
})
// app.patch("/users/:id",middleware,async(req,res)=>{
//     let userData=req.body;
//     let userid=req.params.id;
//     try{
//    let data = await userModel.findByIdAndUpdate( userid,
//             { $set: userData },
//             { new: true, runValidators: true }
//         ).select("-password");
//     if (!data) {
//             return res.status(404).send({ message: "User not found" });
//         }

//         res.send({
//             message: "User partially updated",
//             data: data
//         });
//     }
//     catch (err) {
//         res.status(500).send({ message: "Update failed" });
//     }
//     })
//connecting to database
 mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Connected to Database")
})


app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running on port 3000");
})

// .then(() => {
//     console.log("Connected to Database");

//     app.listen(process.env.port || 3000, () => {
//         console.log("Server is running on port 3000");
//     });
// })
// .catch(err => {
//     console.log("Database connection failed:", err);
// });