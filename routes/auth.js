const express= require('express');
const router = express.Router();
const {User} = require('../models');
const { success, failure } = require('../utils/response'); 
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');

router.post('/register', async(req, res) => {
    try{const body={
        email: req.body.email,
        username: req.body.username,
        nickname: req.body.nickname,
        password: req.body.password,
        sex:2,
        role:0
    };
    const user = await User.create(body);
    delete user.dataValues.password;
    success(res, '注册成功', {user});


} catch(error){
        failure(res, error);
    }
    
});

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
        
       
        const token = jwt.sign({userId: user.id}, process.env.SECRET, {expiresIn: '1h'});
        success(res, '登录成功', {token});
    }    catch(error){
        failure(res,error);
    }   });

    module.exports = router;