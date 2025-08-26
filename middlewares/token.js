const jwt = require('jsonwebtoken');
require('dotenv').config();

const auth = async (req, res, next)=>{
    const token = req.header('auth-token');

    if(!token) {
        return res.status(400).json({message:"No token provided. Access denied"})
    }

    try{
        const payload = jwt.verify(token, process.env.SECRET_KEY );
        req.user = payload
        // if(exp < Date.now().valueOf() / 1000) {
        //     return res.status(403).json({
        //         error: "JWT token has expired, please, Login again"
        //     });
        // } else {
        //     req.email = email;
        //     next()
        // }

        next()
    } catch (error) {
        res.status(501).send('Invalid Token')
    }
}

const verifyRole = (...roles)=>{
    return(req, res, next)=>{
        if(!roles.includes(req.user.role)){
                return res.status(403)
                .json({message:"You do not have access to this resource"})
            }
            next()
    }
}


module.exports = { auth , verifyRole}