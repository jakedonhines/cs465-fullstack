const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];

    if (authHeader == null){
        console.log ('Auth Header Required but NOT PRESENT!');
        return res.sendStatus(401);
    }

    let headers = authHeader.split(' ');
    if (headers.length < 1) {
        console.log('Not enough tokens in auth header: ' + headers.length);
        return res.sendStatus(501);
    }

    const token = authHeader.split(' ')[1];
    if (token == null) {
        console.log ('Null bearer token');
        return res.sendStatus(401);
    }

    const verfied = jwt.verify(token, process.env.JWT_SECRET, (err, verfied) => {
        if (err) {
            return res.sendStatus(401).json('Token validation error!');
        }
        req.auth = verfied;
    });
    next();
}



router.route('/register').post(authController.register);
router.route('/login').post(authController.login);

router.route('/trips')
    .get(tripsController.tripsList)
    //.post(tripsController.tripsAddTrip);
    .post(authenticateJWT, tripsController.tripsAddTrip);

// GET method routes tripsFindByCode, requires parameter
router.route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    //.put(tripsController.tripsUpdateTrip);
    .put(authenticateJWT, tripsController.tripsUpdateTrip);

module.exports = router;