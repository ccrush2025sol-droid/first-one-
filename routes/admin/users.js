const express = require('express');
const {User} = require('../../models'); // 引入User模型
const { status } = require('express/lib/response');
const router = express.Router();
router.get('/', async(req, res) => {
   try{
    const conditions = {order: [['id', 'DESC']]}; // 按照创建时间降序排序
    const users = await User.findAll(conditions);
    res.json({
        status: true,
        message: '获取用户列表成功',
        data:{
            users
        }
    });
    }catch(error){
        res.json({
            status: false,
            message: '获取用户列表失败',
            error: error.message
        });
    }
});

router.get('/:id', async(req, res) => {
    try{
        const user = await getUserById(req);
        res.json({
            status: true,
            message: '获取用户详情成功',
            data: {
                user
            }
        });
    }catch(error){
        res.json({
            status: false,
            message: '获取用户详情失败',
            error: error.message
        });
    }
});

router.post('/', async(req, res) => {
   try{
    const user = await User.create(req.body);
    res.status(201).json({
        status: true,
        message: '创建用户成功',
        data: {
            user
        }
    });
   }
   catch(error){

   }
});
router.delete('/:id', async(req, res) => {
    try{
        const user = await getUserById(req);
        await user.destroy();
        res.json({
            status: true,
            message: '删除用户成功'
        }); 
    }catch(error){
        res.json({
            status: false,
            message: '删除用户失败',
            error: error.message
        });
    }
});
router.put('/:id', async(req, res) => {
    try{
        const user = await getUserById(req);
        await user.update(req.body);
        res.json({
            status: true,
            message: '更新用户成功',
            data: {
                user
            }})
        }
    catch(error){
        res.json({
            status: false,
            message: '更新用户失败',
            error: error.message
        });
    }
});

async function getUserById(req){
    const user = await User.findByPk(req.params.id);
    if(!user){
        throw new NotFoundError('用户不存在');
    }
    return user;
}
module.exports = router;