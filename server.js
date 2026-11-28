const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const authRoutes = require('./routers/authRoutes');
const taskRoutes = require('./routers/taskRoutes');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use(helmet());
const limiter = rateLimit({
    windowMs: 15*60*1000,
    max: 100
});
app.use('/api', limiter);
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);


mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Berhasil terhubung ke database');
    })
    .catch((error) => {
        console.log('Gagal terhubung ke database:', error);
    });

app.get('/', (req, res) => {
    res.json({ message: 'TEST' });
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;