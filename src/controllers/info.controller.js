function getInfo(req, res) {
  res.json({
    data: {
      student: 'Maxim Samarin',
      group: 'SE-2537',
      variant: 3,
      resource: 'recipes',
      endpoints: [
        'GET /',
        'GET /api/recipes',
        'GET /api/recipes?difficulty=<value>',
        'GET /api/recipes/:id',
        'POST /api/recipes',
        'PUT /api/recipes/:id',
        'PATCH /api/recipes/:id',
        'DELETE /api/recipes/:id',
      ],
    },
  });
}

module.exports = { getInfo };
