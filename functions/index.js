const { onValueCreated } = require("firebase-functions/database");
const logger = require("firebase-functions/logger");

exports.tripCreated = onValueCreated(
    "/trips/{tripId}",
    (event) => {

        const trip = event.data.val();

        logger.info("New Trip Created");

        logger.info(trip);

        return null;

    }
);