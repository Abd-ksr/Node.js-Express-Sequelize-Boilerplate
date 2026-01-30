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
    return queryInterface.bulkInsert('roles', [
      {
        id: 1,
        name: 'ADMIN',
        desc: 'Admin role',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 2,
        name: 'MANAGER',
        desc: 'Manager role',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: 3,
        name: 'USER',
        desc: 'User role',
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.dropTable('roles');
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
