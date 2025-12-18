const Prescription = require('../models/Prescription');

// @desc    Add a prescription
// @route   POST /api/prescriptions
// @access  Private
const addPrescription = async (req, res) => {
  try {
    const { clientId, doctorName, medications, date } = req.body;
    const prescription = new Prescription({ clientId, doctorName, medications, date });
    const createdPrescription = await prescription.save();
    res.status(201).json(createdPrescription);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get prescriptions for a client
// @route   GET /api/prescriptions/client/:id
// @access  Private
const getClientPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ clientId: req.params.id }).populate('medications.productId', 'name');
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  addPrescription,
  getClientPrescriptions
};
