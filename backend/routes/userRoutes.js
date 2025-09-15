const express = require("express");
const { createUser, getAllUsers, deleteUser, updateUser } = require("../controller/userController");

const router = express.Router();

// Routes
router.post("/create", createUser);           
router.get("/all", getAllUsers);           
router.put("/update/:id", updateUser);      
router.delete("/:id", deleteUser);      

module.exports = router;
