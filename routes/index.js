const express = require('express');
const router = express.Router();
const {Article,Category,User,Course} = require('../models');
const { failure, success } = require('../utils/response');

/* GET home page. */
router.get('/', async function(req, res, next) {
  try{
    const recommededCourses = await Course.findAll({
      attributes: { exclude: ['content','categoryId','userId'] },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username','nickname','company']
        },
         {model: Category, as: 'category', attributes: ['id', 'name']}],
        
      where: {
        recommended: true
      },
      limit: 10
    });
    const likesCourses = await Course.findAll({
      attributes: { exclude: ['content','categoryId','userId'] },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'username','nickname','company']
        },
         {model: Category, as: 'category', attributes: ['id', 'name']}],
        
      
      order: [['likesCount', 'DESC']],
      limit: 10,
    });
    const IntroductoryCourses = await Course.findAll({
      attributes: { exclude: ['content','categoryId','userId'] },
      where:{introductory: true},
      order:[['id','DESC']],
      limit: 10,
    });
    success(res, '获取首页数据成功',{
      recommededCourses,
      likesCourses,
      IntroductoryCourses
    });
      
  }catch(error){
    failure
  }
});

module.exports = router;
