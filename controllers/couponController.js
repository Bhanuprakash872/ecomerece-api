const Coupon = require('../models/Coupon');

// CREATE coupon
const createCoupon = async (req, res) => {
  try {
    const coupon = new Coupon({
      code: req.body.code,
      discountPercent: req.body.discountPercent,
      expiryDate: req.body.expiryDate,
      isActive: req.body.isActive
    });
    const savedCoupon = await coupon.save();
    res.status(201).json(savedCoupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET all coupons
const getAllCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find();
    res.status(200).json(coupons);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE coupon
const updateCoupon = async (req, res) => {
  try {
    const updatedCoupon = await Coupon.findByIdAndUpdate(
      req.params.id,
      {
        code: req.body.code,
        discountPercent: req.body.discountPercent,
        expiryDate: req.body.expiryDate,
        isActive: req.body.isActive
      },
      { new: true, runValidators: true }
    );
    if (!updatedCoupon) {
      return res.status(404).json({ message: 'Coupon not found' });
    }
    res.status(200).json(updatedCoupon);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE coupon
const deleteCoupon = async (req, res) => {
  try {
    const deletedCoupon = await Coupon.findByIdAndDelete(req.params.id);
    if (!deletedCoupon) {
      return res.status(404).json({ message: 'Coupon not found' });
    }
    res.status(200).json({ message: 'Coupon deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createCoupon,
  getAllCoupons,
  updateCoupon,
  deleteCoupon
};