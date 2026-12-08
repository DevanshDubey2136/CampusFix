const Issue = require("../models/Issue");

// ==========================================
// CREATE ISSUE
// POST /api/issues
// ==========================================

const createIssue = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            location,
            priority
        } = req.body;

        const issue = await Issue.create({
            title,
            description,
            category,
            location,
            priority
        });

        res.status(201).json({
            success: true,
            message: "Issue reported successfully",
            data: issue
        });

    } catch (error) {
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: "Failed to create issue"
        });
    }
};


// ==========================================
// GET ALL ISSUES
// GET /api/issues
// ==========================================

const getAllIssues = async (req, res) => {
    try {
        const { status, category, priority, search } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (category) filter.category = category;
        if (priority) filter.priority = priority;

        if (search) {
            const escapedSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filter.$or = [
                { title: { $regex: escapedSearch, $options: "i" } },
                { description: { $regex: escapedSearch, $options: "i" } },
                { location: { $regex: escapedSearch, $options: "i" } }
            ];
        }

        const issues = await Issue.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: issues.length,
            data: issues
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve issues"
        });
    }
};


// ==========================================
// GET SINGLE ISSUE
// GET /api/issues/:id
// ==========================================

const getIssueById = async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        res.status(200).json({
            success: true,
            data: issue
        });

    } catch (error) {
        const isInvalidId =
            error.name === "CastError" ||
            error.name === "BSONError";

        res.status(isInvalidId ? 400 : 500).json({
            success: false,
            message: isInvalidId
                ? "Invalid issue ID"
                : "Failed to retrieve issue"
        });
    }
};


// ==========================================
// UPDATE ISSUE
// PUT /api/issues/:id
// ==========================================

const updateIssue = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "category",
            "location",
            "priority",
            "status"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one valid field to update"
            });
        }

        const issue = await Issue.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Issue updated successfully",
            data: issue
        });

    } catch (error) {
        const isInvalidId =
            error.name === "CastError" ||
            error.name === "BSONError";

        const isValidationError =
            error.name === "ValidationError" ||
            error.name === "ValidatorError";

        res.status(
            isInvalidId || isValidationError ? 400 : 500
        ).json({
            success: false,
            message: isInvalidId
                ? "Invalid issue ID"
                : isValidationError
                    ? error.message
                    : "Failed to update issue"
        });
    }
};


// ==========================================
// DELETE ISSUE
// DELETE /api/issues/:id
// ==========================================

const deleteIssue = async (req, res) => {
    try {
        const issue = await Issue.findByIdAndDelete(
            req.params.id
        );

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Issue deleted successfully"
        });

    } catch (error) {
        const isInvalidId =
            error.name === "CastError" ||
            error.name === "BSONError";

        res.status(isInvalidId ? 400 : 500).json({
            success: false,
            message: isInvalidId
                ? "Invalid issue ID"
                : "Failed to delete issue"
        });
    }
};


// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
    createIssue,
    getAllIssues,
    getIssueById,
    updateIssue,
    deleteIssue
};