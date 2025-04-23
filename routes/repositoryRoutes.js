const express = require("express");

const {
    getRepositoryFromProjectId
} = require("../controllers/repositoryController");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.use(verifyToken);

router.get("/:projectId", getRepositoryFromProjectId); // Get repository by projectId

module.exports = router;