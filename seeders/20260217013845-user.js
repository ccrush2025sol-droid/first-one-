'use strict';

const e = require('express');
const bcrypt = require('bcryptjs');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    await queryInterface.bulkInsert('Users', [
      {
        email: 'admin@example.com',
        username: 'admin',
        password: bcrypt.hashSync('123123', 10), // 密码
        nickname: '管理员',
        sex: 2,
        
        
        role: 100,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'user1@example.com',
        username: 'user1',
        password:  bcrypt.hashSync('123123', 10), // 密码
        nickname: '普通用户1',
        sex: 1,
        company: '测试公司',
        introduce: '这是普通用户1的介绍',
        role: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'user2@example.com',
        username: 'user2',
        password: bcrypt.hashSync('123123', 10), // 密码
        nickname: '普通用户2',
        sex: 0,
        company: '测试公司',
        introduce: '这是普通用户2的介绍',
        role: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {email: 'user3@example.com',
        username: 'user3',
        password: bcrypt.hashSync('123123', 10), // 密码
        nickname: '普通用户3',
        sex: 1,
        company: '测试公司',
        introduce: '这是普通用户3的介绍',
        role: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      } 
    ]);
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
