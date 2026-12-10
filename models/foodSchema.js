const mongoose=require('mongoose');
let foodSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Min char must be 3"]
    },
    category:{
        type:String,
        required:[true,"Category is required"],
        enum:["Fruits","Indian Dishes","Grains","South Indian"]
    },
    image:{
        type:String,
        required:[true,"Image is Required"]
    },
    servingSize:{
        type:Number,
        default:"100",
        required:[true,"Serving size is required"]
    },
    servingUnit:{
        type:String,
        required:[true,"Serving unit is required"],
        default:"g"
    },
    calories:{
        type:Number,
        required:[true,"Calories is Required"]
    },
    protein:{
           type:Number,
        required:[true,"Proteins is Required"]
    },
    carbs:{
           type:Number,
        required:[true,"Carbs is Required"]
    },
    fats:{
           type:Number,
        required:[true,"fats is Required"]
    },
    fiber:{
           type:Number,
        required:[true,"fiber is Required"]
    },
    sugar:{
           type:Number,
        required:[true,"Sugar is Required"]
    },
    saturatedFat:{
         type:Number,
        required:[true,"SaturatedFat is Required"]

    },
    cholesterol:{
             type:Number,
        required:[true,"cholesterol is Required"]
    },
    sodium:{
         type:Number,
        required:[true,"Sodium is Required"]

    },
    potassium:{
             type:Number,
        required:[true,"potassium is Required"]
    },
    vitaminC:{
         type:Number,
        required:[true,"vitamin C is Required"]

    },
    calcium:{
         type:Number,
        required:[true,"Calcium is Required"]

    },
    iron:{
         type:Number,
        required:[true,"iron is Required"]

    },
    foodType:{
        type:String,
        required:[true,"Food is Required"],
        enum:["Vegetarian","Non-Vegetarian"]
    }
},{timestamps:true})
let foodModel=mongoose.model("foods",foodSchema)
module.exports=foodModel;
