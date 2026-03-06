'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const articles = [];
    const counts = 100;
    for (let i = 1; i <= counts; i++) {
      articles.push({
        title: `Article Title ${i}`,
        content: `This is the content of article ${i}.`,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
    await queryInterface.bulkInsert('Articles', articles, {});
  },

  async down (queryInterface, Sequelize) {
  
     await queryInterface.bulkDelete('Articles', null, {});
     
  }
};
