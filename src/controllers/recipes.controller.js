const recipesModel = require('../models/recipes.model');
const HttpError = require('../utils/httpError');

function notFoundError(id) {
  return new HttpError(404, `Recipe with id ${id} not found`);
}

async function listRecipes(req, res) {
  const recipes = await recipesModel.findAll({ difficulty: req.query.difficulty });
  res.json({ count: recipes.length, data: recipes });
}

async function getRecipe(req, res) {
  const recipe = await recipesModel.findById(req.params.id);
  if (!recipe) {
    throw notFoundError(req.params.id);
  }
  res.json({ data: recipe });
}

async function createRecipe(req, res) {
  const recipe = await recipesModel.create(req.body);
  res.status(201).set('Location', `${req.baseUrl}/${recipe.id}`).json({ data: recipe });
}

async function replaceRecipe(req, res) {
  const recipe = await recipesModel.replace(req.params.id, req.body);
  if (!recipe) {
    throw notFoundError(req.params.id);
  }
  res.json({ data: recipe });
}

async function updateRecipe(req, res) {
  const recipe = await recipesModel.update(req.params.id, req.body);
  if (!recipe) {
    throw notFoundError(req.params.id);
  }
  res.json({ data: recipe });
}

async function deleteRecipe(req, res) {
  const isDeleted = await recipesModel.remove(req.params.id);
  if (!isDeleted) {
    throw notFoundError(req.params.id);
  }
  res.status(204).end();
}

module.exports = {
  listRecipes,
  getRecipe,
  createRecipe,
  replaceRecipe,
  updateRecipe,
  deleteRecipe,
};
