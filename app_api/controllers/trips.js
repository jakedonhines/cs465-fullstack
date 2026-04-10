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

// POST: /trips
// Adds a new Trip
// response must include HTML status code and JSON message
const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    });

    const q = await newTrip.save();
        
        if (!q){
            // Database returned no data
            return res.status(404).json(err);
        } else {
            // database returned trip
            return res.status(201).json(q);
        }
    
}

// PUT: /trips/:tripCode
// Updates trip
// response must include HTML status code and JSON message
const tripsUpdateTrip = async(req, res) => {
    console.log(req.params);
    console.log(req.body);

    const q = await Model.findOneAndUpdate({ 'code' : req.params.tripCode }, {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
    }).exec();

    if(!q) { 
        // Database returned no data
        return res.status(400).json(err);
    } else {
        // Database returned trip
        return res.status(201).json(q);
    } 
}

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip
};