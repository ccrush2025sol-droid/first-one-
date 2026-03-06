const express = require('express');
const router = express.Router();
const {Article,Category,User,Course} = require('../models');
const { failure, success } = require('../utils/response');
router.get('/me', async function(req, res, next) {
    try{
        const user = await getUser(req);
        success(res, '获取用户信息成功', {user});
    }catch(error){
        failure(res, error);
    } 
});


router.put('/info', async function(req, res, next) {
    try{
      const body = {
        nickname: req.body.nickname,
        company: req.body.company,
        avatar: req.body.avatar,
        sex:req.body.sex,
        introduce:req.body.introduce
      };
      const user = await getUser(req);
      await user.update(body);
      success(res, '更新用户信息成功', {user  
      });
    }catch(error){
        failure(res, error);
    }

});


async function getUser(req){
    const id = req.userId;
    const user = await User.findByPk(id);
    if (!user) {      throw new Error('用户不存在');}
    
    return user;

}

module.exports = router;
