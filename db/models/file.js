const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 255
    },
    content: {
        type: String
    },
    repositoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'repository',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }
}, {timestamps: true});

const File = mongoose.model("file", fileSchema);
module.exports = File;