const express = require("express");
const { verifyToken } = require("../middleware/auth");

const router = express.Router();

router.use(verifyToken);

// define all the routes here


module.exports = router;
