'use strict';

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
    await queryInterface.bulkInsert('Courses', [
      { name: 'JavaScript入门',  categoryId: 1, recommended: true,  introductory: true, userId: 1, createdAt: new Date(), updatedAt: new Date() },
      { name: 'Node.js实战', categoryId: 2, recommended: true, introductory: false, userId: 1, createdAt: new Date(), updatedAt: new Date() }], {});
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
