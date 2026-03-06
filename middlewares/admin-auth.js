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
        const user = await User.findByPk(userId);
        if (!user){
            throw new Error('用户不存在');
        }
        if (user.role !== 100){
            throw new Error('用户权限不足');
        }
        req.user = user;
        next();
    } catch (err) {
        failure (res, err);
    }
}