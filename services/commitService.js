const Commit = require('../db/models/commit');

/**
 * Create a new commit
 * @param {Object} commitData - Commit data
 * @returns {Promise<Object>} - Created commit
 */
const createCommit = async (commitData) => {
    try {
        const commit = new Commit(commitData);
        return await commit.save();
    } catch (error) {
        throw new Error(`Error creating commit: ${error.message}`);
    }
};

/**
 * Get commits by repository ID
 * @param {String} repositoryId - Repository ID
 * @returns {Promise<Array>} - Array of commits
 */
const getCommitsByRepositoryId = async (repositoryId) => {
    try {
        return await Commit.find({ repositoryId }).sort({ createdAt: -1 });
    } catch (error) {
        throw new Error(`Error getting commits: ${error.message}`);
    }
};

/**
 * Get commit by ID
 * @param {String} commitId - Commit ID
 * @returns {Promise<Object>} - Commit object
 */
const getCommitById = async (commitId) => {
    try {
        const commit = await Commit.findById(commitId);

        if (!commit) {
            throw new Error('Commit not found');
        }

        return commit;
    } catch (error) {
        throw new Error(`Error getting commit: ${error.message}`);
    }
};

/**
 * Get commit by hash
 * @param {String} hash - Commit hash
 * @returns {Promise<Object>} - Commit object
 */
const getCommitByHash = async (hash) => {
    try {
        const commit = await Commit.findOne({ hash });

        if (!commit) {
            throw new Error('Commit not found');
        }

        return commit;
    } catch (error) {
        throw new Error(`Error getting commit: ${error.message}`);
    }
};

/**
 * Delete commit
 * @param {String} commitId - Commit ID
 * @returns {Promise<Object>} - Deleted commit
 */
const deleteCommit = async (commitId) => {
    try {
        const commit = await Commit.findByIdAndDelete(commitId);

        if (!commit) {
            throw new Error('Commit not found');
        }

        return commit;
    } catch (error) {
        throw new Error(`Error deleting commit: ${error.message}`);
    }
};

module.exports = {
    createCommit,
    getCommitsByRepositoryId,
    getCommitById,
    getCommitByHash,
    deleteCommit
}; 