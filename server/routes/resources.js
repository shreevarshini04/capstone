const router = require('express').Router();
const Resource = require('../models/Resource');
const adminOnly = require('../middleware/auth');

const FIELDS = ['title', 'category', 'description', 'contactNumber', 'websiteLink'];

// Accept only the fields an admin is allowed to set
const pickFields = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const notFound = (res) => res.status(404).json({ message: 'Resource not found' });

// GET /api/resources?search=&category=   (public)
router.get('/', async (req, res, next) => {
  try {
    const { search, category } = req.query;
    const filter = {};
    if (typeof search === 'string' && search.trim()) {
      filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    if (typeof category === 'string' && category) filter.category = category;
    res.json(await Resource.find(filter).sort({ dateAdded: -1 }));
  } catch (err) {
    next(err);
  }
});

// GET /api/resources/:id   (public)
router.get('/:id', async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return notFound(res);
    res.json(resource);
  } catch (err) {
    next(err);
  }
});

// POST /api/resources   (admin)
router.post('/', adminOnly, async (req, res, next) => {
  try {
    res.status(201).json(await Resource.create(pickFields(req.body)));
  } catch (err) {
    next(err);
  }
});

// PUT /api/resources/:id   (admin)
router.put('/:id', adminOnly, async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return notFound(res);
    resource.set(pickFields(req.body));
    res.json(await resource.save()); // save() runs all validators
  } catch (err) {
    next(err);
  }
});

// DELETE /api/resources/:id   (admin)
router.delete('/:id', adminOnly, async (req, res, next) => {
  try {
    const resource = await Resource.findByIdAndDelete(req.params.id);
    if (!resource) return notFound(res);
    res.json({ message: 'Resource deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
