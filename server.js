const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const { initDB } = require("./utils/initDB");
const { logger } = require("./middleware/logger");

const app = express();
const port = process.env.PORT || 5000;

app.use(logger);
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("Hello, World!");
});


const startServer = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/codeflowdb');
        console.log('MongoDB connected');

        app.listen(port, () => {
            console.log(`Server is running at http://localhost:${port}`);
        });
        initDB();

    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
};

startServer();