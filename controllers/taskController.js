const Task = require("../db/models/task.js");
const mongoose = require("mongoose");

const createTask = async (req, res) => {
    const {title, description, status, kanbanId} = req.body;
    const newTask = new Task(title, description, status, kanbanId);

    try {
        await newTask.save();
        res.status(200).json({success: true, message: "Task added successfully"});    
    } catch (error) {
        res.status(500).json({success: true, message: "Server Error."})
    }
}

const getAllTasks = async (req, res) => {
    try {
        const {kanbanId} = req.body;
        const tasks = await Task.find({kanbanId: kanbanId});
        res.status(200).json({success: true, data: tasks});
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error."});
    }
}

const getTaskById = async (req, res) => {
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({success: false, message: "Task not found!"});
    }

    try {
        const task = await Task.findById(id);
        res.status(200).json({success: true, data: task});
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error."});
    }
}

const updateTask = async (req, res) => {
    const {id} = req.params;
    const {title, description, status, kanbanId} = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({success: false, message: "Task not found!"});
    }

    try {
        const updatedTask = await Task.findByIdAndUpdate(id, {title, description, status, kanbanId}, {new: true});
        res.status(200).json({success: true, data: updatedTask});
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error."});
    }
}

const deleteTask = async (req, res) => {
    const {id} = req.params;

    if(!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({success: false, message: "Task not found!"});
    }

    try {
        await Task.findByIdAndDelete(id);
        res.status(200).json({success: true, message: "Task deleted successfully"});
    } catch (error) {
        res.status(500).json({success: false, message: "Server Error."});
    }
}

module.exports = { createTask, getAllTasks, getTaskById, updateTask, deleteTask };