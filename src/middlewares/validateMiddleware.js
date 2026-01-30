const { validationResult } = require('express-validator');
const { NotFoundError } = require('../utils/error/errorHandlers');

const validateFields = (req, res, next) => {
    const errors = validationResult(req)
    if (errors.isEmpty()) {
      return next()
    }
    const extractedErrors = []
    errors.array().map(err => extractedErrors.push({ [err.path]: err.msg }));  
    throw new NotFoundError(`Validation errors`, extractedErrors);
  }
  module.exports = validateFields;
