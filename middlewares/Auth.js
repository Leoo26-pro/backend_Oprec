const jwt = require('jsonwebtoken');
const Auth = (req, res, next) => {
    const autHeader = req.header('Authorization');
    if (!autHeader || !autHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Akses ditolak'});
    }

    const token = autHeader.split(' ')[1];

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decode;
        next();
    }

    catch (error) {
        res.status(401).json({ 
            message: 'Token tidak valid',
            detailError: error.message
        });
    }
};

module.exports = Auth;