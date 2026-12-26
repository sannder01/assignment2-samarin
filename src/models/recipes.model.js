const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'recipes.json');

const DIFFICULTIES = ['easy', 'medium', 'hard'];
const FIELDS = ['name', 'cuisine', 'difficulty', 'cookingTime'];
const REQUIRED_FIELDS = ['name', 'difficulty'];

const rules = {
  name(value) {
    const isValid = typeof value === 'string' && value.trim() !== '';
    return isValid ? null : 'name must be a non-empty string';
  },
  cuisine(value) {
    return typeof value === 'string' ? null : 'cuisine must be a string';
  },
  difficulty(value) {
    return DIFFICULTIES.includes(value)
      ? null
      : `difficulty must be one of: ${DIFFICULTIES.join(', ')}`;
  },
  cookingTime(value) {
    const isValid = Number.isInteger(value) && value > 0;
    return isValid ? null : 'cookingTime must be an integer greater than 0';
  },
};

function validate(fields, { partial = false } = {}) {
  const errors = [];

  for (const field of FIELDS) {
    if (fields[field] === undefined) {
      if (!partial && REQUIRED_FIELDS.includes(field)) {
        errors.push(`${field} is required`);
      }
      continue;
    }

    const error = rules[field](fields[field]);
    if (error) {
      errors.push(error);
    }
  }

  return errors;
}

function pickFields(source) {
  const picked = {};
  for (const field of FIELDS) {
    if (source[field] !== undefined) {
      picked[field] = source[field];
    }
  }
  if (picked.name) {
    picked.name = picked.name.trim();
  }
  return picked;
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (err) {
    if (err.code !== 'ENOENT') {
      throw err;
    }
    await writeAll([]);
    return [];
  }
}

async function writeAll(recipes) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(recipes, null, 2) + '\n', 'utf8');
}

async function findAll({ difficulty } = {}) {
  const recipes = await readAll();
  if (difficulty === undefined) {
    return recipes;
  }
  const wanted = String(difficulty).toLowerCase();
  return recipes.filter((recipe) => recipe.difficulty.toLowerCase() === wanted);
}

async function findById(id) {
  const recipes = await readAll();
  return recipes.find((recipe) => recipe.id === id) ?? null;
}

async function create(fields) {
  const recipes = await readAll();
  const now = new Date().toISOString();
  const recipe = {
    id: crypto.randomUUID(),
    ...pickFields(fields),
    createdAt: now,
    updatedAt: now,
  };
  recipes.push(recipe);
  await writeAll(recipes);
  return recipe;
}

async function replace(id, fields) {
  const recipes = await readAll();
  const index = recipes.findIndex((recipe) => recipe.id === id);
  if (index === -1) {
    return null;
  }
  recipes[index] = {
    id,
    ...pickFields(fields),
    createdAt: recipes[index].createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(recipes);
  return recipes[index];
}

async function update(id, fields) {
  const recipes = await readAll();
  const index = recipes.findIndex((recipe) => recipe.id === id);
  if (index === -1) {
    return null;
  }
  recipes[index] = {
    ...recipes[index],
    ...pickFields(fields),
    updatedAt: new Date().toISOString(),
  };
  await writeAll(recipes);
  return recipes[index];
}

async function remove(id) {
  const recipes = await readAll();
  const remaining = recipes.filter((recipe) => recipe.id !== id);
  if (remaining.length === recipes.length) {
    return false;
  }
  await writeAll(remaining);
  return true;
}

module.exports = { validate, findAll, findById, create, replace, update, remove };
