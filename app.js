 express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const adminAuthMiddleware = require('./middlewares/admin-auth'); // 引入管理员认证中间件
const userAuthMiddleware = require('./middlewares/user-auth'); // 引入用户认证中间件
require('dotenv').config();

//前台路由文件
const articlesRouter = require('./routes/articles');
const chaptersRouter = require('./routes/chapters'); // 引入管理员章节路由
const indexRouter = require('./routes/index');
const coursesRouter = require('./routes/courses');
const categoriesRouter = require('./routes/categories');
const usersRouter = require('./routes/users');
const settingsRouter = require('./routes/settings');
const authRouter = require('./routes/auth');
const likesRouter = require('./routes/likes');
//后台路由文件
const adminCategoriesRouter = require('./routes/admin/categories'); // 引入管理员分类路由
const adminArticlesRouter = require('./routes/admin/articles'); // 引入管理员文章路由
const adminSettingsRouter = require('./routes/admin/settings'); // 引入管理员设置路由
const adminUsersRouter = require('./routes/admin/users'); // 引入管理员用户路由
const adminCourseRouter = require('./routes/admin/courses'); // 引入管理员课程路由
const adminChapterRouter = require('./routes/admin/chapters'); // 引入管理员章节路由   
const adminAuthRouter = require('./routes/admin/auth'); // 引入管理员认证路由 
const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));
//前台路由
app.use('/', indexRouter);
app.use('/categories', categoriesRouter);
app.use('/users',userAuthMiddleware, usersRouter);
app.use('/courses', coursesRouter);
app.use('/chapters', chaptersRouter);
app.use('/articles', articlesRouter);
app.use('/settings', settingsRouter);
app.use('/auth', authRouter);
app.use('/likes', userAuthMiddleware, likesRouter);
//后台路由
app.use('/admin/articles',adminAuthMiddleware, adminArticlesRouter); // 使用管理员文章路由
app.use('/admin/categories',adminAuthMiddleware, adminCategoriesRouter); // 使用管理员分类路由
app.use('/admin/settings',adminAuthMiddleware, adminSettingsRouter); // 使用管理员设置
app.use('/admin/users', adminAuthMiddleware, adminUsersRouter); // 使用管理员用户路由
app.use('/admin/chapters', adminAuthMiddleware, adminChapterRouter); // 使用管理员章节路由
app.use('/admin/courses', adminAuthMiddleware, adminCourseRouter); // 使用管理员课程路由
app.use('/admin/auth', adminAuthRouter); // 使用管理员认证路由
module.exports = app;
