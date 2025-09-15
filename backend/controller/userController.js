const User = require("../model/User");

// Create a new user
const createUser = async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth } = req.body;

     
        if (!firstName || !lastName || !dateOfBirth) {
            return res.status(400).json({
                success: false,
                message: "All fields (firstName, lastName, dateOfBirth) are required"
            });
        }

        // Create new user
        const user = new User({
            firstName,
            lastName,
            dateOfBirth
        });

        const savedUser = await user.save();

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: savedUser
        });
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({
            success: false,
            message: "Error creating user",
            error: error.message
        });
    }
};

// Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: users
        });
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching users",
            error: error.message
        });
    }
};

// Update a user
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, dateOfBirth } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !dateOfBirth) {
            return res.status(400).json({
                success: false,
                message: "All fields (firstName, lastName, dateOfBirth) are required"
            });
        }

        const user = await User.findByIdAndUpdate(
            id,
            { firstName, lastName, dateOfBirth },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({
            success: false,
            message: "Error updating user",
            error: error.message
        });
    }
};

// Delete a user
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: user
        });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({
            success: false,
            message: "Error deleting user",
            error: error.message
        });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    updateUser,
    deleteUser
};
