import mongoose from "mongoose";

const { Schema } = mongoose;

// the users model will have the name, email, password, profilepicture

// create schema
const userSchema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, trim: true, unique: true },
        password: { type: String, required: true },
        profilepicture: { type: String }
    },
    { timestamps: true }
);

// create the actual model
const User = mongoose.model("User", userSchema);

export default User;
