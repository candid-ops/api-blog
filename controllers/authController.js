import User from "../models/userModel.js";
// hash password
import bycrypt from "bcrypt";

async function Register(req, res) {
  try {
    // what data we will be using
    const { name, email, password } = req.body;

    // check if a user already exists

    const existinguser = await User.findOne({ email });
    if (existinguser) {
      res.status(404).json({ message: "User Already Exists" });
    }

    // hash password before saving it
    const hashedPassword = await bycrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      profilepicture: null,
    });
    // return a response
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// login

async function Login(req, res) {
  try {
    const { email, password } = req.body;

    // check if user exists
    const existinguser = await User.findOne({ email });

    if (!existinguser) {
      res.status(404).json({ message: "Invalid Credentials" });
    }
    // check if password mathes
    const comparePassword = await bycrypt.compare(
      password,
      existinguser.password
    );

    if (!comparePassword) {
      res.status(404).json({ message: "Invalid Credentials" });
    }

    res.status(200).json(existinguser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export {Register, Login}

