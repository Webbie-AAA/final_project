const jwt = require('jsonwebtoken')

function authenticator(req, res, next){
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({
            message: 'Unauthorised. No token provided'
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = {user_id: decoded.user_id};
        next();
    } catch(error){
        return res.status(401).json({message: 'Forbidden - Invalid or expired token'})
    }
}

module.exports = authenticator;