import blogModal from "../models/blogModel.js";

// Get all blogs
async function getAllBlogs(req, res) {
  try {
    const blogs = await blogModal.find().populate("createdBy", "name email").sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Get one blog
async function getOneBlog(req, res) {
  try {
    const blog = await blogModal.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found!" });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Create a blog
async function createBlog(req, res) {
  try {
    const blog = await blogModal.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Delete a blog
async function deleteBlog(req, res) {
  try {
    const blog = await blogModal.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found!" });
    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

// Update a blog
async function updateBlog(req, res) {
  try {
    const blog = await blogModal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!blog) return res.status(404).json({ message: "Blog not found!" });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export { getAllBlogs, getOneBlog, createBlog, deleteBlog, updateBlog };
