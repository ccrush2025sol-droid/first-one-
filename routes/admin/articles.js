const express = require('express');
const {Article} = require('../../models'); // 引入Article模型
const { status } = require('express/lib/response');
const router = express.Router();
const {Op:OpTypes} = require('sequelize');
const {NotFoundError,success,failure} = require('../../utils/response');
router.get('/', async(req, res) => {
   try{
    const query=req.query;
    const conditions = {order: [['id', 'DESC']]}; // 按照创建时间降序排序
    const currentPage= Math.abs(Number(query.currentPage)) || 1;
    const pageSize = Math.abs(Number(query.pageSize)) || 10;
    conditions.offset = (currentPage - 1) * pageSize;
    conditions.limit = pageSize;
    if (query.title){
        conditions.where = {
            title: {
                [OpTypes.like]: `%${query.title}%`
            }
        };
    }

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
        failure(res,error);
    }
});

router.get('/:id', async(req, res) => {
    try{
        const article = await getArticleById(req);
       success(res, '获取文章详情成功',{
            article
        });
    }catch(error){
        failure(res,error);
    }
});

router.post('/', async(req, res) => {
   try{
    const body= filterBody(req.body);
    const article = await Article.create(body);
   success(res, '创建文章成功',{
        article
    },201);
   }
   catch(error){
   failure(res,error);}
});
router.delete('/:id', async(req, res) => {
    try{
        const article = await getArticleById(req);
        await article.destroy();
        success(res, '删除文章成功');
    }catch(error){
      failure(res,error);
    }
});
router.put('/:id', async(req, res) => {
    try{
        const body = filterBody(req.body);
        const article = await getArticleById(req);
        await article.update(body);
        success(res, '更新文章成功',{
            article
        });
    }catch(error){
        failure(res,error);
    }
});

async function getArticleById(req){
    const article = await Article.findByPk(req.params.id);
    if(!article){
        throw new NotFoundError('文章不存在');
    }
    return article;
}
function filterBody(body){
    return{
        title: body.title,
        content: body.content,
    }
}

module.exports = router;