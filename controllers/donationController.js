const Donation = require('../models/Donation');

async function createDonation(req, res, next) {
  try {
    const { title, description, category, quantity, lng, lat, expiryAt } = req.body;
    const images = (req.files || []).map(f => '/' + f.path.replace(/\\/g, '/'));

    if (!title) return res.status(400).json({ msg: 'Title required' });

    const donation = new Donation({
      title,
      description,
      category,
      quantity: Number(quantity || 1),
      images,
      donor: req.user.id,
      pickupLocation: (lng && lat) ? { type: 'Point', coordinates: [Number(lng), Number(lat)] } : undefined,
      expiryAt: expiryAt ? new Date(expiryAt) : undefined
    });

    await donation.save();
    res.status(201).json(donation);
  } catch (err) {
    next(err);
  }
}

async function getNearby(req, res, next) {
  try {
    const { lng, lat, maxDistance = 5000 } = req.query;
    if (!lng || !lat) return res.status(400).json({ msg: 'lng and lat required' });

    const donations = await Donation.find({
      pickupLocation: {
        $near: {
          $geometry: { type: "Point", coordinates: [Number(lng), Number(lat)] },
          $maxDistance: Number(maxDistance)
        }
      },
      status: 'available'
    }).limit(100);

    res.json(donations);
  } catch (err) {
    next(err);
  }
}

async function getDonation(req, res, next) {
  try {
    const d = await Donation.findById(req.params.id).populate('donor', 'name email phone');
    if (!d) return res.status(404).json({ msg: 'Donation not found' });
    res.json(d);
  } catch (err) {
    next(err);
  }
}

module.exports = { createDonation, getNearby, getDonation };
