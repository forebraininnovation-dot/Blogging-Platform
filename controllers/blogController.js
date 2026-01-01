const Blog = require("../models/Blog");

exports.createBlog = async (req, res) => {
  const blog = await Blog.create({
    title: req.body.title,
    content: req.body.content,
    author: req.user
  });
  res.status(201).json(blog);
};

exports.getAllBlogs = async (req, res) => {
  const blogs = await Blog.find().populate("author", "name email");
  res.json(blogs);
};

exports.getSingleBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id).populate("author", "name");
  if (!blog) return res.status(404).json({ message: "Blog not found" });
  res.json(blog);
};

exports.updateBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  if (blog.author.toString() !== req.user)
    return res.status(403).json({ message: "Unauthorized" });

  blog.title = req.body.title || blog.title;
  blog.content = req.body.content || blog.content;

  await blog.save();
  res.json(blog);
};

exports.deleteBlog = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  if (blog.author.toString() !== req.user)
    return res.status(403).json({ message: "Unauthorized" });

  await blog.deleteOne();
  res.json({ message: "Blog deleted successfully" });
};
