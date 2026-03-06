const express = require('express');
const router = express.Router();
const {Course,Category,User,Chapter} = require('../models'); // 引入Course模型
const { failure, success } = require('../utils/response');
const { Op } = require('sequelize');

router.get('/', async(req, res) => {
    try{
    const query=req.query;
    
    const currentPage= Math.abs(Number(query.currentPage)) || 1;
    const pageSize = Math.abs(Number(query.pageSize)) || 10;
   
    if (!query.categoryId){
        throw new Error('分类ID不能为空');
    }
    const conditions={
        where:{
            categoryId: query.categoryId
        },
        order: [['id', 'DESC']],
        offset: (currentPage - 1) * pageSize,
        limit: pageSize
    };
    const courses= await Course.findAll(conditions);
    success(res, '获取课程列表成功', {courses});}
catch(error){
        failure(res, error);
    }   
});

router.get('/:id', async(req, res) => {
    try{
        const {id} = req.params;
        const condition={
            attributes:{exclude: ['categoryId','userId']},
            include:[
               { model:Category,
                as:'category',
                attributes:['id','name']
               },
               {
                model:User,
                as:'user',
                attributes:['id','username','nickname','company']
               },
               {
                model:Chapter,
                as:'chapters',
                attributes:['id','title','rank','createdAt'],
                order:[['rank','ASC']]
               },
            ],
        };
        const course= await Course.findByPk(id,condition);
        if (!course){throw new Error('课程不存在');};
        success(res, '获取课程详情成功', {course});
    }catch(error){
        failure(res, error);
    }
});

module.exports = router;