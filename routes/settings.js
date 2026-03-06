const express = require('express');
const {Setting} = require('../models'); 
const { success, failure } = require('../utils/response');

const router = express.Router();


router.get('/', async(req, res) => {
   try{
    const setting = await Setting.findOne();
    success(res, '获取设置列表成功', {setting});
   }catch(error){
    failure(res, error);
   }
});



module.exports = router;