const express = require("express");

const router = express.Router();

// Import controller functions
const {
    createIssue,
    getAllIssues,
    getIssueById,
    updateIssue,
    deleteIssue
} = require("../controllers/issueController");


// CREATE ISSUE
// POST /api/issues
router.post("/", createIssue);


// GET ALL ISSUES
// GET /api/issues
router.get("/", getAllIssues);


// GET SINGLE ISSUE
// GET /api/issues/:id
router.get("/:id", getIssueById);


// UPDATE ISSUE
// PUT /api/issues/:id
router.put("/:id", updateIssue);


// DELETE ISSUE
// DELETE /api/issues/:id
router.delete("/:id", deleteIssue);


// Export router
module.exports = router;