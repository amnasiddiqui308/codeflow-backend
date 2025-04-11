const mongoose = require('mongoose');

const commitSchema = new mongoose.Schema({
    hash: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    message: {
        type: String,
        required: true,
        trim: true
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

const Commit = mongoose.model('commit', commitSchema);
module.exports = Commit;