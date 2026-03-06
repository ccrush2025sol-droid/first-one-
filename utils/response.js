
class BadRequestError extends Error {
  constructor(message) {
    super(message);
    this.name = 'BadRequestError';
    this.statusCode = 400;
  }
}
class   UnauthorizedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnauthorizedError';
    this.statusCode = 401;
  }
}
function success(res, message, data = {},code = 200) {
  res.status(code).json({
    status: true,
    message,
    data
  });
}
function failure(res, error) {
    if (error.name === 'SequelizeValidationError') {
        const errors = error.errors.map((e) => e.message);
        return res.status(400).json({
            status: false,
            message: '请求参数错误',
            errors
        });
    }
    if (error.name === 'BadRequestError') {
        return res.status(400).json({
            status: false,
            message: '请求参数错误',
            errors: error.message
        });
    }
    if (error.name === 'UnauthorizedError') {
        return res.status(401).json({
            status: false,
            message: '未授权',
            errors: error.message
        }
        );
    }
    if (error.name === 'NOtFoundError') {
        return res.status(404).json({
            status: false,
            message: '资源不存在',
            errors: error.message
        });
    }
        
    res.status(500).json({
        status: false,
        message: '服务器错误',
        errors: error.message
    });
}
module.exports = {
  
    success,
    failure
};