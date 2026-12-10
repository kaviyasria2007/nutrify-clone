const trackModel=require('../models/trackSchema')
const AddTrack=async(req,res)=>{
    let userData=req.body;
    try{
        let data=await trackModel.create(userData);
        res.status(201).send({"message":"Food item added to your track"})
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to load"})
        console.log(err)
    }
}
const TrackId=async(req,res)=>{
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
}
const TrackDate=async(req,res)=>{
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
}
module.exports={AddTrack,TrackId,TrackDate}