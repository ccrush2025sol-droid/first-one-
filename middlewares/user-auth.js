const jwt=require('jsonwebtoken');
const {User} = require('../models');
const { failure } = require('../utils/response');
module.exports = async function(req, res, next){
    try{
        const {token} = req.headers;
        if (!token){
            throw new Error('请提供token');
        }
        const decoded = jwt.verify(token, process.env.SECRET);
        const {userId} = decoded;
        
        req.userId = userId;
        next();
    } catch (err) {
        failure (res, err);
    }
}