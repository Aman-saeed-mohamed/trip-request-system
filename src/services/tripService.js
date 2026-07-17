import {
    ref,
    push,
    update,
    query,
    orderByChild,
    equalTo
} from "firebase/database";
import { database } from "../firebase/firebaseConfig.js";

import Trip from "../models/Trip.js";

import { get, child } from "firebase/database";


function validateTrip(pickup, destination, city, category) {

    if (!pickup.trim()) {
        throw new Error("Pickup location is required.");
    }

    if (!destination.trim()) {
        throw new Error("Destination is required.");
    }

    if (!city.trim()) {
        throw new Error("City is required.");
    }

    if (category !== "Standard" && category !== "Premium") {
        throw new Error("Invalid category.");
    }

}

export async function createTrip(
    riderId,
    pickup,
    destination,
    city,
    category
) {

    validateTrip(
        pickup,
        destination,
        city,
        category
    );

    const tripRef = push(
        ref(database, "trips")
    );

    const tripId = tripRef.key;

    const trip = new Trip(
        riderId,
        pickup,
        destination,
        city,
        category
    );

    const now = Date.now();

    trip.createdAt = now;
    trip.updatedAt = now;

    const updates = {};

    updates[`trips/${tripId}`] = trip;

    updates[
        `availableTrips/${city}/${category}/${tripId}`
    ] = true;

    await update(
        ref(database),
        updates
    );

    return tripId;

}

export async function getAvailableTrips(city, category) {

    const snapshot = await get(
        child(
            ref(database),
            `availableTrips/${city}/${category}`
        )
    );

    if (!snapshot.exists()) {
        return [];
    }

    const tripIds = Object.keys(snapshot.val());

    const trips = [];

    for (const tripId of tripIds) {

        const tripSnapshot = await get(
            ref(database, `trips/${tripId}`)
        );

        if (tripSnapshot.exists()) {

            trips.push({
                id: tripId,
                ...tripSnapshot.val()
            });

        }

    }

    return trips;

}



export async function getTripsByRider(riderId) {

    const tripsQuery = query(

        ref(database, "trips"),

        orderByChild("riderId"),

        equalTo(riderId)

    );

    const snapshot = await get(tripsQuery);

    if (!snapshot.exists()) {

        return [];

    }

    const trips = [];

    snapshot.forEach((child) => {

        trips.push({

            id: child.key,

            ...child.val()

        });

    });

    return trips;

}