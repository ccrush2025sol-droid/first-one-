const express = require('express');
const {Setting} = require('../../models'); 
const { status, get } = require('express/lib/response');
const router = express.Router();
router.get('/', async(req, res) => {
   try{
    
    const setting = await getSetting();
    res.json({
        status: true,
        message: '获取设置列表成功',
        data:{
            setting
        }
    });
    }catch(error){
        res.json({
            status: false,
            message: '获取设置列表失败',
            error: error.message
        });
    }
});


router.put('/', async(req, res) => {
    try{

        const setting = await getSetting();
        await setting.update(req.body);
        res.json({
            status: true,
            message: '更新设置成功',
            data: {
                setting
            }})
        }
    catch(error){
        res.json({
            status: false,
            message: '更新设置失败',
            error: error.message
        });
    }
});
async function getSetting(){
    const setting = await Setting.findOne();
    if(!setting){
        throw new NotFoundError('设置不存在');
    }
    return setting;
}


module.exports = router;