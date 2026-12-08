const API_URL = "http://localhost:5000/api/issues";
let allIssues = [];

// Get HTML elements
const issueForm = document.getElementById("issueForm");

// Fetch all issues and update dashboard
async function fetchIssues() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to fetch issues");
        }

        const issues = data.data;
        allIssues = issues;

        // Update dashboard statistics
        const total = issues.length;

        const pending = issues.filter(
            issue => issue.status === "Pending"
        ).length;

        const inProgress = issues.filter(
            issue => issue.status === "In Progress"
        ).length;

        const resolved = issues.filter(
            issue => issue.status === "Resolved"
        ).length;

        document.getElementById("totalIssues").textContent = total;
        document.getElementById("pendingIssues").textContent = pending;
        document.getElementById("progressIssues").textContent = inProgress;
        document.getElementById("resolvedIssues").textContent = resolved;

        // Display issues in the table
        applyFilters();

        console.log("Dashboard and issues updated!");

    } catch (error) {
        console.error("Error fetching issues:", error);
    }
}


// Display issues in HTML table
function displayIssues(issues) {

    const tableBody = document.getElementById("issuesTableBody");

    if (!issues.length) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6">No issues reported yet.</td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = issues.map(issue => `
        <tr>
            <td>${escapeHTML(issue.title)}</td>
            <td>${escapeHTML(issue.category)}</td>
            <td>${escapeHTML(issue.location)}</td>
            <td>${escapeHTML(issue.priority)}</td>
            <td>${escapeHTML(issue.status)}</td>
            <td>
                <button class="edit-btn" data-id="${issue._id}">
                    Update
                </button>

                <button class="delete-btn" data-id="${issue._id}">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}
// Search and filter issues
function applyFilters() {

    const searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase();

    const statusValue = document
        .getElementById("statusFilter")
        .value;

    const categoryValue = document
        .getElementById("categoryFilter")
        .value;

    const filteredIssues = allIssues.filter(issue => {

        const matchesSearch =
            issue.title.toLowerCase().includes(searchValue) ||
            issue.description.toLowerCase().includes(searchValue) ||
            issue.location.toLowerCase().includes(searchValue);

        const matchesStatus =
            !statusValue || issue.status === statusValue;

        const matchesCategory =
            !categoryValue || issue.category === categoryValue;

        return matchesSearch && matchesStatus && matchesCategory;
    });

    displayIssues(filteredIssues);
}


// Search event
document.getElementById("searchInput")
    .addEventListener("input", applyFilters);


// Status filter event
document.getElementById("statusFilter")
    .addEventListener("change", applyFilters);


// Category filter event
document.getElementById("categoryFilter")
    .addEventListener("change", applyFilters);

// Prevent HTML injection when displaying database values
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
// Submit a new issue
if (issueForm) {
    issueForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const issueData = {
            title: document.getElementById("title").value,
            description: document.getElementById("description").value,
            category: document.getElementById("category").value,
            priority: document.getElementById("priority").value,
            location: document.getElementById("location").value
        };

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(issueData)
            });

            const result = await response.json();

            if (response.ok) {
                alert("Issue reported successfully!");
                issueForm.reset();
                fetchIssues();
            } else {
                alert(result.message || "Failed to report issue.");
            }

        } catch (error) {
            console.error("Error submitting issue:", error);
            alert("Could not connect to the server.");
        }
    });
}

// Load issues when page opens
fetchIssues();