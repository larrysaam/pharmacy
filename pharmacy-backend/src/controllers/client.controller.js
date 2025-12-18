const Client = require('../models/Client');
const Prescription = require('../models/Prescription');

// @desc    Create a client
// @route   POST /api/clients
// @access  Private
const createClient = async (req, res) => {
  try {
    const { fullName, phone } = req.body;
    const client = new Client({ fullName, phone });
    const createdClient = await client.save();
    res.status(201).json(createdClient);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get all clients
// @route   GET /api/clients
// @access  Private
const getClients = async (req, res) => {
  try {
    const clients = await Client.find({});
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Get client history (prescriptions)
// @route   GET /api/clients/:id
// @access  Private
const getClientHistory = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) {
      return res.status(404).json({ message: 'Client not found' });
    }
    const prescriptions = await Prescription.find({ clientId: req.params.id }).populate('medications.productId', 'name');
    res.json({ client, prescriptions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Update a client
// @route   PUT /api/clients/:id
// @access  Private
const updateClient = async (req, res) => {
  try {
    const { fullName, phone } = req.body;
    const client = await Client.findById(req.params.id);
    if (client) {
      client.fullName = fullName || client.fullName;
      client.phone = phone || client.phone;
      const updatedClient = await client.save();
      res.json(updatedClient);
    } else {
      res.status(404).json({ message: 'Client not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

// @desc    Delete a client
// @route   DELETE /api/clients/:id
// @access  Private
const deleteClient = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (client) {
      await client.remove();
      res.json({ message: 'Client removed' });
    } else {
      res.status(404).json({ message: 'Client not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
};

module.exports = {
  createClient,
  getClients,
  getClientHistory,
  updateClient,
  deleteClient
};
