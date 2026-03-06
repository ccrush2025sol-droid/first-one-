const express = require('express');
const router = express.Router();
const {Article} = require('../models');
const { failure, success } = require('../utils/response');  
const { route } = require('./chapters');

router.get('/', async(req, res) => {
    try{
        const query=req.query;
            
            const currentPage= Math.abs(Number(query.currentPage)) || 1;
            const pageSize = Math.abs(Number(query.pageSize)) || 10;
            const conditions={
                order: [['id', 'DESC']], // 按照创建时间降序排序
                offset: (currentPage - 1) * pageSize,
                limit: pageSize,
                attributes: { exclude: ['content'] }, // 不返回content字段
            };
           
        
            const {count,rows} = await Article.findAndCountAll(conditions);
            success(res, '获取文章列表成功',{
                articles: rows,
                pagination: {
                    currentPage,
                    pageSize,
                    total: count
                }
            });
    }catch(error){
        failure(res, error);
    }
});

router.get('/:id', async(req, res) => {
    try{
        const { id } = req.params;
        const article = await Article.findByPk(id );
        if (!article) {
            throw new Error('文章不存在');
        }
        success(res, '获取文章详情成功', { article });
    } catch(error) {
        failure(res, error);
    }
});
module.exports = router; 