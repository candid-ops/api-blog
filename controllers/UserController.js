import User from "../models/userModel.js";
import bcrypt from "bcrypt";

// GET USER BY ID
async function getUserById(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password"); // hide password
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// GET ALL USERS
async function getAllUsers(req, res) {
  try {
    const users = await User.find();   // <-- fetch all users
    res.status(200).json(users);       // <-- send the response
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// UPDATE USER (with image-only upload)
async function updateUser(req, res) {
  try {
    const { id } = req.params;
    const updates = { ...req.body };

    // Hash password if provided
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    // Add profile picture if uploaded and is an image
    if (req.file) {
      if (!req.file.mimetype.startsWith("image/")) {
        return res.status(400).json({ message: "Only image files are allowed!" });
      }
      updates.profilepicture = req.file.path;
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
      select: "-password", // removes password automatically
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// DELETE USER
async function deleteUser(req, res) {
  try {
    const { id } = req.params;
    const user = await User.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export { getUserById, updateUser, deleteUser, getAllUsers };
