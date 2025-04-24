const express = require("express");

const {
    getRepositoryFromProjectId,
    getAllFiles
} = require("../controllers/repositoryController");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.use(verifyToken);

router.get("/:projectId", getRepositoryFromProjectId); // Get repository by projectId
router.get("/files/:repositoryId", getAllFiles);

module.exports = router;