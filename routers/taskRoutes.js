const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Auth = require('../middlewares/Auth');

router.post('/', Auth, async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title || title.trim() === '') {
            return res.status(400).json({ message: 'Judul tugas tidak boleh kosong' });
        }

        const newTask = new Task({
            user: req.user.id,
            title,
            description,
            priority,
            dueDate
        });

        const savedTask = await newTask.save();
        res.status(201).json({ 
            message: 'Tugas berhasil ditambahkan', 
            task: savedTask 
        });

        } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: 'Input tugas tidak valid', error: error.message });
        }
        res.status(500).json({ message: 'Terjadi kesalahan saat menambahkan tugas', error: error.message });
    }
});

router.get('/stats', Auth, async (req, res) => {
    try {
        const total = await Task.countDocuments({ user: req.user.id});
        const completed = await Task.countDocuments({ user: req.user.id, isCompleted: true });
        const pending = total - completed;

        res.status(200).json({
            stats: {
            total,
            completed,
            pending
            }
        });
    } 
    catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan saat mengambil statistik tugas', error: error.message });
    }
});

router.get('/', Auth, async (req, res) => {
    try {

        const { status, priority, search} = req.query;
        const filter = { user: req.user.id };

        if (status === 'completed') {
            filter.isCompleted = true;
        } 
        else if (status === 'pending') {
            filter.isCompleted = false;
        }

        if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
            filter.priority = priority;
        }
        if (search && search.trim() !== '') {
            filter.$or = [
                { title: { $regex: search.trim(), $options: 'i'}},
                { description: { $regex: search.trim(), $options: 'i'}}
            ];
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ tasks });
        } catch (error) {
        res.status(500).json({ message: 'Terjadi kesalahan saat mengambil tugas', error: error.message });
        }
    });

router.put('/:id', Auth, async (req, res) => {
    try {
        const { title, description, isCompleted, priority, dueDate } = req.body;
        
        if (title !== undefined && title.trim() === '') {
            return res.status(400).json({ message: 'Judul tugas tidak boleh kosong'});
        }

        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        }

        if (task.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Akses ditolak' });
        }

        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (isCompleted !== undefined) task.isCompleted = isCompleted;
        if (priority !== undefined) task.priority = priority;
        if (dueDate !== undefined) task.dueDate = dueDate;

        const updatedTask = await task.save();
        res.status(200).json({ 
            message: 'Tugas berhasil diperbarui', 
            task: updatedTask 
        });

    }catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: 'Input tugas tidak valid'});
        }
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'ID tugas tidak valid'});
        }
        res.status(500).json({ message: 'Terjadi kesalahan saat memperbarui tugas', error: error.message});
    }
});

router.delete('/:id', Auth, async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: 'Tugas tidak ditemukan'});
        }

        if (task.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Akses ditolak'});
        }

        await task.deleteOne();
        res.status(200).json({ message: 'Tugas berhasil dihapus'});
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'ID tugas tidak valid'});
        }
        res.status(500).json({ message: 'Terjadi kesalahan saat menghapus tugas', error: error.message});
    }
});

module.exports = router;