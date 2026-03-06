const express = require('express');
const {User} = require('../../models');
const { Op } = require('sequelize');
const bcrypt = require('bcrypt');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { success, failure } = require('../../utils/response');
const crypto = require('crypto');

router.post('/login', async(req, res) => { 
    
    try{ 
        
        const {login, password} = req.body;

        if (!login || !password){
            throw new Error('请输入用户名和密码');
        }
         const conditon = {
            where:{ [Op.or]:[
                {username: login},
                {email: login}]}
        };
        const user = await User.findOne(conditon);
        
        
        if (!user){
            throw new Error('用户不存在');     
             
        };
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid){
            throw new Error('密码错误');
        }
        
        if (user.role !== 100){
            throw new Error('用户权限不足');
        }
        const token = jwt.sign({userId: user.id}, process.env.SECRET, {expiresIn: '1h'});
        success(res, '登录成功', {token});
    }    catch(error){
        failure(res,error);
    }   });
    module.exports = router;