const { body, param, query, validationResult } = require('express-validator');
module.exports = curdValidator = {
    add: [
        body('name').isLength({ min: 2, max: 100 }).notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
    ],
    find: [
        param('id').isNumeric().notEmpty().withMessage('ID is required'),
    ],
    update: [
        param('id').isNumeric().notEmpty().withMessage('ID is required'),
        body('name').notEmpty().isLength({ min: 2, max: 100 }).withMessage('Name must be between 2 and 100 characters'),
        body('email').notEmpty().withMessage('Valid email is required'),
    ],
    delete: [
        param('id').isNumeric().notEmpty().withMessage('ID is required'),
    ],
    trash: [
        param('id').isNumeric().notEmpty().withMessage('ID is required'),
    ],
    error: (req, res, next) => {
        console.log('Validation Error Middleware Invoked');
        const error = validationResult(req);
        console.log('Validation Errors:', error.array());
        if (!error.isEmpty()) {
            return res.error(error.array().filter((err) => err.msg).map((err) => err.msg).join(', '));
        }
        next();
    }
}