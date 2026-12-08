const mongoose = require("mongoose");

// Define Issue Schema
const issueSchema = new mongoose.Schema(
    {
        // Issue Title
        title: {
            type: String,
            required: [true, "Issue title is required"],
            trim: true,
            minlength: [5, "Title must contain at least 5 characters"],
            maxlength: [100, "Title cannot exceed 100 characters"]
        },

        // Issue Description
        description: {
            type: String,
            required: [true, "Issue description is required"],
            trim: true,
            minlength: [10, "Description must contain at least 10 characters"],
            maxlength: [1000, "Description cannot exceed 1000 characters"]
        },

        // Issue Category
        category: {
            type: String,
            required: [true, "Please select an issue category"],
            enum: [
                "Electrical",
                "Plumbing",
                "Internet",
                "Cleanliness",
                "Furniture",
                "Infrastructure",
                "Other"
            ]
        },

        // Issue Location
        location: {
            type: String,
            required: [true, "Issue location is required"],
            trim: true,
            maxlength: [150, "Location cannot exceed 150 characters"]
        },

        // Issue Priority
        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        // Issue Status
        status: {
            type: String,
            enum: ["Pending", "In Progress", "Resolved"],
            default: "Pending"
        }
    },

    {
        timestamps: true
    }
);

// Create Issue Model
const Issue = mongoose.model("Issue", issueSchema);

// Export Model
module.exports = Issue;