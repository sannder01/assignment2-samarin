const express = require('express');
const recipesController = require('../controllers/recipes.controller');
const recipesModel = require('../models/recipes.model');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const validate = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(recipesController.listRecipes)
  .post(validate(recipesModel.validate), recipesController.createRecipe)
  .all(methodNotAllowed('GET', 'POST'));

router
  .route('/:id')
  .get(recipesController.getRecipe)
  .put(validate(recipesModel.validate), recipesController.replaceRecipe)
  .patch(validate(recipesModel.validate, { partial: true }), recipesController.updateRecipe)
  .delete(recipesController.deleteRecipe)
  .all(methodNotAllowed('GET', 'PUT', 'PATCH', 'DELETE'));

module.exports = router;
