require('dotenv').config();
const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;    
    const authToken = authHeader && authHeader.startsWith('Bearer ');    
    if(!authToken) {
      return res.status(401).json({message : 'missing auth'});
    }

    const token = authHeader.split(' ')[1]
    jwt.verify(token,process.env.ACCESS_TOKEN_SECRET, (err, user)=> {
        if(err) {
            return res.status(403).json({message : 'invalid auth'});
        }
        req.user = user;
        next();
    });    
};

const autherizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        console.log('req.user>>>'+JSON.stringify(req.user))
        const userRole = req.user.role;
        if(!allowedRoles.includes(userRole)) {
            return res.status(403).json({message: 'forbidden'});
        }
        next();
    }
}

module.exports = {
    authenticateToken,
    autherizeRoles
} 