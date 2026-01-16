
const mongoose=require('mongoose')    // modelsfolder e basically database er kaj i kra hoye thake

const contactSchema=mongoose.Schema({

     id:
     { type: Number, 
      unique: true }, // new custom id
     
    first_name:
    {
        type:String
    },
    last_name:
    {
        type:String
    },
    email:
    {
        type:String
    },
    phone:
    {
        type:Number
    },
    address:
    {
        type:String
    }

})

const contact=mongoose.model("contacts",contactSchema) // mongoose.model("collection name",schema (jeta mongoose define kora hoyeche)  )

module.exports=contact