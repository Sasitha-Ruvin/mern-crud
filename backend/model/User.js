const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, "First name is required"],
        trim: true,
        maxlength: [50, "First name cannot exceed 50 characters"]
    },
    lastName: {
        type: String,
        required: [true, "Last name is required"],
        trim: true,
        maxlength: [50, "Last name cannot exceed 50 characters"]
    },
    dateOfBirth: {
        type: Date,
        required: [true, "Date of birth is required"]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);
