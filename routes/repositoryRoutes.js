const express = require("express");

const {
    getRepositoryFromProjectId,
    getAllFiles,
    getAllCommits
} = require("../controllers/repositoryController");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.use(verifyToken);

router.get("/:projectId", getRepositoryFromProjectId); // Get repository by projectId
router.get("/files/:repositoryId", getAllFiles);
router.get("/commits/:repositoryId", getAllCommits);

module.exports = router;