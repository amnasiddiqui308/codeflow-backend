const {
    getRepositoryByProjectId
} = require("../services/repositoryService");


const getRepositoryFromProjectId = async (req, res) => {
    const { projectId } = req.params;
    try {
        const repository = await getRepositoryByProjectId(projectId);
        if (!repository) {
            return res.status(404).json({ message: "Repository not found" });
        }
        
        return res.status(200).json({
            success: true,
            repository
        });
    } catch (error) {
        console.error("Error fetching repository:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

module.exports = {
    getRepositoryFromProjectId  
}