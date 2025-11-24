import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import blogrouter from "./routes/blogsRoute.js";
import authRoutes from "./routes/authRoute.js"
import userRoutes from "./routes/userRoute.js"

dotenv.config();
const app = express();
app.use(cors({origin:"http://localhost:2000",credentials:true}))


// ✅ Middleware to parse JSON
app.use(express.json({limit:"10mb"}));


// make the uploads folder accesible publicly(Access from the frontend)
app.use("/uploads",express.static("uploads"))

// Test route
app.get("/test", (req, res) => {
  res.send("<h1>Test Route Working</h1>");
});

// Blog routes
app.use("/api/blogs", blogrouter);

// auth Routes

app.use("/api/auth", authRoutes);

app.use("/api/user", userRoutes);


// All routes not specified
app.use((req, res) => {
  res.status(404).send("<h1>Route Not Found</h1>");
});

// Connect DB
const db = process.env.MONGO_URI;

async function dbconnection() {
  try {
    await mongoose.connect(db);
    console.log("DB connected");
    app.listen(2000, () => {
      console.log("server running at http://localhost:2000");
    });
  } catch (error) {
    console.log(error, "Failed to connect to DB");
  }
}

dbconnection();
