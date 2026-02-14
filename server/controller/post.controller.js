const Post = require("../models/post");

exports.createPost = async (req, res) => {
    try {
        const post = await Post.create(req.body);
        res.status(201).json(post)
    } catch (error) {
        res.status(400).json({message: error.message});
    }
}

exports.getAllPosts = async (req, res) =>{
   const posts = await Post.find();
    res.json(posts);
};

exports.getPostById = async (req, res) =>{
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({message: "Post not found "})
    res.json(post);
};

exports.updatePost = async (req, res) =>{
    const post = await Post.findOneAndUpdate({_id: req.params.id}, req.body)
    res.json(post)
};

exports.deletePost = async (req, res) => {
  await Post.findOneAndDelete({_id: req.params.id})
  res.json({ message: "Post deleted" });
};
