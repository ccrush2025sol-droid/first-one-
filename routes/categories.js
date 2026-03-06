const express = require('express');
const router = express.Router();
const {Category} = require('../models');
const { failure, success } = require('../utils/response');  




router.get('/', async(req, res) => {
    try{
        const categories = await Category.findAll(
            {order: [['rank', 'ASC'], ['id', 'DESC']]}
        );
        success(res, '获取分类列表成功', {categories});
    }catch(error){
        failure(res, error);
    }  
});

module.exports = router;