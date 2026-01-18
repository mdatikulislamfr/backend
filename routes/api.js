const express = require('express');
const route = express.Router();
// Importing controller functions---------------------------------------
// curd controller
const CurdController = require('../app/controllers/CurdController');
const curdValidator = require('../app/validator/curdValidator');
route.get('/curd', CurdController.index);
route.post('/curd/add', curdValidator.add, curdValidator.error, CurdController.add);
route.get('/curd/find/:id', curdValidator.find, curdValidator.error, CurdController.find);
route.put('/curd/update/:id', curdValidator.update, curdValidator.error, CurdController.update);
route.delete('/curd/delete/:id', curdValidator.delete, curdValidator.error, CurdController.delete);
route.patch('/curd/trash/:id', curdValidator.trash, curdValidator.error, CurdController.trash);
// Importing controller functions end-----------------------------------
module.exports = route;