const express = require("express");
const Task = require("../models/Task");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

/*
====================================
GET ALL TASKS
GET /api/tasks
====================================
*/
router.get("/", protect, async (req, res) => {
    try {

        const tasks = await Task.find({
            user: req.user
        }).sort({ createdAt: -1 });

        res.status(200).json(tasks);

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }
});

/*
====================================
CREATE TASK
POST /api/tasks
====================================
*/
router.post("/", protect, async (req, res) => {

    try {

        const { title, description } = req.body;

        if (!title) {

            return res.status(400).json({
                message: "Task title is required"
            });

        }

        const task = await Task.create({

            title,
            description,
            user: req.user

        });

        res.status(201).json(task);

    }

    catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/*
====================================
UPDATE TASK
PUT /api/tasks/:id
====================================
*/
router.put("/:id", protect, async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        if (task.user.toString() !== req.user) {

            return res.status(401).json({
                message: "Not Authorized"
            });

        }

        task.title = req.body.title || task.title;

        task.description =
            req.body.description || task.description;

        if (req.body.completed !== undefined) {

            task.completed = req.body.completed;

        }

        const updatedTask = await task.save();

        res.json(updatedTask);

    }

    catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

/*
====================================
DELETE TASK
DELETE /api/tasks/:id
====================================
*/
router.delete("/:id", protect, async (req, res) => {

    try {

        const task = await Task.findById(req.params.id);

        if (!task) {

            return res.status(404).json({
                message: "Task not found"
            });

        }

        if (task.user.toString() !== req.user) {

            return res.status(401).json({
                message: "Not Authorized"
            });

        }

        await task.deleteOne();

        res.json({
            message: "Task Deleted Successfully"
        });

    }

    catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

});

module.exports = router;