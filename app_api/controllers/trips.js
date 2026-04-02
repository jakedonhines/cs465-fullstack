const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

// Get: /trips
// lists all trips
// response must include HTML status code and JSON message
const tripsList = async (req, res) => {
    const q = await Model.find({}).exec();

    if (!q){
        // Database returned no data
        return res.status(404).json(err);
    } else {
        // Database returned trip list
        return res.status(200).json(q);
    }
};

// Get: /trips/:tripCode
// lists a single trip
// response must include HTML status code and JSON message
const tripsFindByCode = async (req, res) => {
    const q = await Model.find({'code' : req.params.tripCode}).exec();

    if (!q){
        // Database returned no data
        return res.status(404).json(err);
    } else {
        // database returned trip
        return res.status(200).json(q);
    }    
};

module.exports = {
    tripsList,
    tripsFindByCode
};