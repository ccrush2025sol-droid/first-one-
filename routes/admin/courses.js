const express = require('express');
const {Course,Category,User,Chapter} = require('../../models'); // 引入Course模型
const { status } = require('express/lib/response');
const router = express.Router();
router.get('/', async(req, res) => {
   try{
    const conditions = getConditions();
    const courses = await Course.findAll(conditions);
    res.json({
        status: true,
        message: '获取课程列表成功',
        data:{
            courses
        }
    });
    }catch(error){
        res.json({
            status: false,
            message: '获取课程列表失败',
            error: error.message
        });
    }
});

router.get('/:id', async(req, res) => {
    try{
        const conditon= getConditions();
        const course = await getCourseById(req,conditon);
        res.json({
            status: true,
            message: '获取课程详情成功',
            data: {
                course
            }
        });
    }catch(error){
        res.json({
            status: false,
            message: '获取课程详情失败',
            error: error.message
        });
    }
});

router.post('/', async(req, res) => {
   try{
    const course = await Course.create(req.body);
    res.status(201).json({
        status: true,
        message: '创建课程成功',
        data: {
            course
        }
    });
   }
   catch(error){

   }
});
router.delete('/:id', async(req, res) => {
    try{
        const course = await getCourseById(req);
        const count = await Chapter.count({where: {CourseId: course.id}});
        if (count > 0){
            throw new Error('无法删除课程，请先删除相关章节');
        }
        await course.destroy();
        res.json({
            status: true,
            message: '删除课程成功'
        }); 
    }catch(error){
        res.json({
            status: false,
            message: '删除课程失败',
            error: error.message
        });
    }
});
router.put('/:id', async(req, res) => {
    try{
        const course = await getCourseById(req);
        await course.update(req.body);
        res.json({
            status: true,
            message: '更新课程成功',
            data: {
                course
            }})
        }
    catch(error){
        res.json({
            status: false,
            message: '更新课程失败',
            error: error.message
        });
    }
});

async function getCourseById(req){
    const course = await Course.findByPk(req.params.id);
    if(!course){
        throw new NotFoundError('课程不存在');
    }
    return course;
}
function getConditions(){
    return {
        attributes: {exclude: ['categoryId', 'userId' ]},
        include: [
            {model: Category, as: 'category',
                attributes: ['id', 'name']},
            
            {model: User, as: 'user',
                attributes: ['id', 'username','avatar']},
            ]
            
        
    };
}
module.exports = router;