const express = require('express');
const {Chapter,Course} = require('../../models'); // 引入Chapter模型
const { status, get } = require('express/lib/response');
const router = express.Router();
router.get('/', async(req, res) => {
   try{
    const conditions = getConditions();
    const chapters = await Chapter.findAll(conditions);
    res.json({
        status: true,
        message: '获取章节列表成功',
        data:{
            chapters
        }
    });
    }catch(error){
        res.json({
            status: false,
            message: '获取章节列表失败',
            error: error.message
        });
    }
});

router.get('/:id', async(req, res) => {
    try{
        const conditon= getConditions();
        const chapter = await getChapterById(req,conditon);
        res.json({
            status: true,
            message: '获取章节详情成功',
            data: {
                chapter
            }
        });
    }catch(error){
        res.json({
            status: false,
            message: '获取章节详情失败',
            error: error.message
        });
    }
});

router.post('/', async(req, res) => {
   try{
    const chapter = await Chapter.create(req.body);
    res.status(201).json({
        status: true,
        message: '创建章节成功',
        data: {
            chapter
        }
    });
   }
   catch(error){

   }
});
router.delete('/:id', async(req, res) => {
    try{
        const chapter = await getChapterById(req);
        await chapter.destroy();
        res.json({
            status: true,
            message: '删除章节成功'
        }); 
    }catch(error){
        res.json({
            status: false,
            message: '删除章节失败',
            error: error.message
        });
    }
});
router.put('/:id', async(req, res) => {
    try{
        const chapter = await getChapterById(req);
        await chapter.update(req.body);
        res.json({
            status: true,
            message: '更新章节成功',
            data: {
                chapter
            }})
        }
    catch(error){
        res.json({
            status: false,
            message: '更新章节失败',
            error: error.message
        });
    }
});

async function getChapterById(req){
    const chapter = await Chapter.findByPk(req.params.id);
    if(!chapter){
        throw new NotFoundError('章节不存在');
    }
    return chapter;
};
function getConditions(){
    return {
        attributes: {exclude: ['CourseId']},
        include: [
            {model: Course, as: 'course',
                attributes: ['id', 'name']},
            
           
            ]
            
        
    }
};
module.exports = router;