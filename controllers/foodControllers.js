const foodModel = require('../models/foodSchema')
const Foods=async(req,res)=>{
    try{
        let data=await foodModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err)
    }
}
const Search=async (req,res)=>{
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
}
let AddNewFood=async(req,res)=>{
    let userData=req.body;
    try{
        let data = await foodModel.create(userData);
        res.status(200).send({"message":"Food added successfully"})
    }
    catch(err){
         res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
    }

}
module.exports={Foods,Search,AddNewFood};