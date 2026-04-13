const express = require('express');
const router = express.Router();

const Task = require('../models/Task');

//GET API - HTTP Method (Read API Operation)
router.get('/', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

router.get('/:id', async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (!task) {
        return res.status(404).json({message: 'Task not found'});
    }
    res.json(task);
});

//POST API - HTTP Method (Create API Operation)
router.post('/', async (req, res) => {
    const task = new Task(req.body);
    await task.save();

    res.json({
        message: 'Task added',
        task
    });
});

//PUT API - HTTP Method (Update API Operation)
router.put('/:id', async (req, res, next) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.json({
            message: 'Task got updated',
            task
        });
    } catch (err) {
        next(err);
    }
});

//DELETE API - HTTP Method (Delete API Operation)
router.delete('/:id', async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({
        message: "Task deleted",
    });
});

module.exports = router;