const prisma = require('./prismaClient.js');

// User CRUD operations
const createUser = async (req, res) => {
  try {
    const { email, name, age } = req.body;

    // DB call section: use Prisma client to create a User record
    const user = await prisma.user.create({
      data: {
        email,
        name,
        age,
      },
    });
    if(!email || !name || !age){
      return res.status(401).json({
        success:false,
        message:"all the context require..."
      })
    }
    if(!user){
      return res.status(500).json({message:'internal error'})
    }

    return res.status(201).json(user);
  } catch (error) {
    console.error("createUser error:", error);
    return res.status(500).json({ error: "Unable to create user" });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: { posts: true },
    });
    return res.status(200).json(users);
  } catch (error) {
    console.error("getUsers error:", error);
    return res.status(500).json({ error: "Unable to fetch users" });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: { posts: true },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("getUserById error:", error);
    return res.status(500).json({ error: "Unable to fetch user" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { email, name, age } = req.body;

    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { email, name, age },
    });

    return res.status(200).json(user);
  } catch (error) {
    console.error("updateUser error:", error);
    return res.status(500).json({ error: "Unable to update user" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({
      where: { id: Number(id) },
    });

    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("deleteUser error:", error);
    return res.status(500).json({ error: "Unable to delete user" });
  }
};

// Post CRUD operations
const createPost = async (req, res) => {
  try {
    const { title, content, published = false, authorId } = req.body;

    // DB call section: use Prisma client to create a Post record
    const post = await prisma.post.create({
      data: {
        title,
        content,
        published,
        authorId: Number(authorId),
      },
    });

    return res.status(201).json(post);
  } catch (error) {
    console.error("createPost error:", error);
    return res.status(500).json({ error: "Unable to create post" });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: true },
    });
    return res.status(200).json(posts);
  } catch (error) {
    console.error("getPosts error:", error);
    return res.status(500).json({ error: "Unable to fetch posts" });
  }
};

const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({
      where: { id: Number(id) },
      include: { author: true },
    });

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    return res.status(200).json(post);
  } catch (error) {
    console.error("getPostById error:", error);
    return res.status(500).json({ error: "Unable to fetch post" });
  }
};

const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, published } = req.body;

    const post = await prisma.post.update({
      where: { id: Number(id) },
      data: { title, content, published },
    });

    return res.status(200).json(post);
  } catch (error) {
    console.error("updatePost error:", error);
    return res.status(500).json({ error: "Unable to update post" });
  }
};

const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.post.delete({
      where: { id: Number(id) },
    });

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("deletePost error:", error);
    return res.status(500).json({ error: "Unable to delete post" });
  }
};

module.exports = {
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
};
