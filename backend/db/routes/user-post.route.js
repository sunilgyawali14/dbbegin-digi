const express = require('express')
const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
} = require('../controller/user-post.controller.js');

const router = express.Router();

// User routes
router.post("/users", createUser);
router.get("/users", getUsers);
router.get("/users/:id", getUserById);
router.put("/users/:id", updateUser);
router.delete("/users/:id", deleteUser);

// Post routes
router.post("/posts", createPost);
router.get("/posts", getPosts);
router.get("/posts/:id", getPostById);
router.put("/posts/:id", updatePost);
router.delete("/posts/:id", deletePost);

module.exports = router;
