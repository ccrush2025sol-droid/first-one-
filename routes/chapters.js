const express = require('express');
const router = express.Router();
const {Chapter,Course,User} = require('../models');
const { failure, success } = require('../utils/response');  

router.get('/:id', async(req, res) => {
    try{
        const { id } = req.params;
        const condition={
            attributes:{exclude: ['courseId']},
            include:[
                { model:Course,
                as:'course',
                attributes:['id','name'],
                include:[
                    {
                        model:User,
                        as:'user',
                        attributes:['id','username','nickname','company']
                    }
                ]
               },
            ],

        };
        const chapter = await Chapter.findByPk(id, condition);
        if (!chapter) {
            throw new Error('章节不存在');
        }
        success(res, '获取章节详情成功', { chapter });
    }catch(error){
        failure(res, error);
    }

});
module.exports = router;