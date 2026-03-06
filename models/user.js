'use strict';
const {
  Model
} = require('sequelize');
const bcrypt = require('bcryptjs');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      models.User.hasMany(models.Course, { as: 'courses'  });
   
      models.User.hasMany(models.Course, { through: models.Like, foreignKey: 'userId', as: 'likedCourses' });
    }
  }
  User.init({
    email: DataTypes.STRING,
    username: DataTypes.STRING,
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: '密码不能为空'
        },
        set(value){
          if(value.length < 6){
            throw new Error('密码长度不能小于6');
          }
          const salt = bcrypt.genSaltSync(10);
          const hash = bcrypt.hashSync(value, salt);
          this.setDataValue('password', hash);
        }
    }},
    nickname: DataTypes.STRING,
    sex: {
      type: DataTypes.TINYINT,
      defaultValue: 0,
      allowNull: false
    },
    company: DataTypes.STRING,
    introduce: DataTypes.TEXT,
    role: {
      type: DataTypes.TINYINT,
      defaultValue: 0,
      allowNull: false
    },
    
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};