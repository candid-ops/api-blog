import mongoose from "mongoose";

// create a plan of your data(blueprint)

const {Schema} = mongoose

const blogSchema = new mongoose.Schema({
    title:{type:String,required:true},
    snippet:{type:String,required:true},
    body:{type:String,required:true},
    //refrence a user
    createdBy:{type:mongoose.Schema.Types.ObjectId, ref:"User"}

})
// timestamp=>Tell us when something is created or edited
{timestamps:true}

const  blogModal = mongoose.model("blog",blogSchema)

export default blogModal


