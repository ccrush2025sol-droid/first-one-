const express = require('express');
const {Like,User,Course} = require('../models'); 
const { success, failure } = require('../utils/response');
const router = express.Router();

router.post('/', async(req, res) => {
    try{
        const userId = req.userId;
        const {courseId} = req.body;
        const course = await Course.findByPk(courseId);
        console.log(course);
        if (!course){
            throw new Error('课程不存在');
        }
        const like = await Like.findOne({where:{userId, courseId}});
        if (like){
            await like.destroy();
            await course.decrement('likesCount');
            success(res, '取消点赞成功');
        }else{
            await Like.create({userId, courseId});
            await course.increment('likesCount');
            success(res, '点赞成功');
        }
    }catch(error){
        failure(res, error);
    }}); 
router.get
module.exports = router;