const mongoose=require('mongoose');
let userSchema=mongoose.Schema({
   name:{
    type:String,
    required:[true,"Name is Mandatory"],
    minlength:[2,"Atleast 2 characters must be there"]
   },
   age:{
    type:Number,
    required:[true,"Age is Required"],
    min:[16,"Age should be atleast 16"]
   },
   email:{
    type:String,
    unique:[true,"Email is Required"]
   },
   password:{
    type:String,
    required:[true,"Password is Required"],
    minlength:[8,"Min 8 characters are required"]
   },
   height:{
    type:Number,
    required:[true,"Height field is Mandatory"],
   },
   weight:{
     type:Number,
    required:[true,"Weight field is Mandatory"],
   },
   role:{
    type:String,
    required:[true,"Role Field is Mandatory"],
    enum:["user","Admin"]
   }

},{timestamps:true})
let userModel=mongoose.model("users",userSchema);
module.exports=userModel;