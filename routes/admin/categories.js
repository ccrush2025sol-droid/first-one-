const express = require('express');
const {Category} = require('../../models'); // 引入Category模型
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
    if (query.name){
        conditions.where = {
            name: {
                [OpTypes.like]: `%${query.name}%`
            }
        };
    }

    const {count,rows} = await Category.findAndCountAll(conditions);
    success(res, '获取列表成功',{
        categories: rows,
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
        const category = await getCategoryById(req);
       success(res, '获取分类详情成功',{
            category
        });
    }catch(error){
        failure(res,error);
    }
});

router.post('/', async(req, res) => {
   try{
    const body= filterBody(req.body);
    const category = await Category.create(body);
   success(res, '创建分类成功',{
        category
    },201);
   }
   catch(error){
   failure(res,error);}
});
router.delete('/:id', async(req, res) => {
    try{
        const category = await getCategoryById(req);
        await category.destroy();
        success(res, '删除分类成功');
    }catch(error){
      failure(res,error);
    }
});
router.put('/:id', async(req, res) => {
    try{
        const body = filterBody(req.body);
        const category = await getCategoryById(req);
        await category.update(body);
        success(res, '更新分类成功',{
            category
        });
    }catch(error){
        failure(res,error);
    }
});

async function getCategoryById(req){
    const category = await Category.findByPk(req.params.id);
    if(!category){
        throw new NotFoundError('分类不存在');
    }
    return category;
}
function filterBody(body){
    return{
        name: body.name,
        rank: body.rank,
    }
}

module.exports = router;