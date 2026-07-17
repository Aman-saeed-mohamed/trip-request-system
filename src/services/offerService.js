import {
    ref,
    push,
    set,
    get,
    update,
    runTransaction
} from "firebase/database";

import { database } from "../firebase/firebaseConfig.js";
import Offer from "../models/Offer.js";

export async function submitOffer(
    tripId,
    driverId,
    price
) {

    if (!price || Number(price) <= 0) {
        throw new Error("Price must be greater than zero.");
    }

    // Check trip exists
    const tripRef = ref(database, `trips/${tripId}`);

    const tripSnapshot = await get(tripRef);

    if (!tripSnapshot.exists()) {
        throw new Error("Trip not found.");
    }

    const trip = tripSnapshot.val();

    // Trip must still be searching
    if (trip.status !== "Searching") {
        throw new Error("Trip is no longer accepting offers.");
    }

    // Check existing offers
    const offersRef = ref(database, `offers/${tripId}`);

    const offersSnapshot = await get(offersRef);

    if (offersSnapshot.exists()) {

        let alreadySubmitted = false;

        offersSnapshot.forEach((child) => {

            const offer = child.val();

            if (offer.driverId === driverId) {
                alreadySubmitted = true;
            }

        });

        if (alreadySubmitted) {
            throw new Error(
                "You have already submitted an offer for this trip."
            );
        }

    }

    const offerRef = push(offersRef);

    const offer = new Offer(
        driverId,
        price
    );

    await set(
        offerRef,
        offer
    );

    return offerRef.key;

}

export async function getOffers(tripId) {

    const snapshot = await get(
        ref(database, `offers/${tripId}`)
    );

    if (!snapshot.exists()) {
        return [];
    }

    const offers = [];

    snapshot.forEach((child) => {

        offers.push({
            id: child.key,
            ...child.val()
        });

    });

    return offers;

}

export async function acceptOffer(tripId, offerId) {

    const tripRef = ref(database, `trips/${tripId}`);

    const tripSnapshot = await get(tripRef);

    if (!tripSnapshot.exists()) {
        throw new Error("Trip not found.");
    }

    const trip = tripSnapshot.val();

    if (trip.status !== "Searching") {
        throw new Error("Trip has already been accepted.");
    }

    const offersRef = ref(database, `offers/${tripId}`);

    const offersSnapshot = await get(offersRef);

    if (!offersSnapshot.exists()) {
        throw new Error("No offers found.");
    }

    const selectedOffer = offersSnapshot.child(offerId);

    if (!selectedOffer.exists()) {
        throw new Error("Offer not found.");
    }

    const acceptedDriver =
        selectedOffer.val().driverId;

    const updates = {};

    updates[`trips/${tripId}/status`] = "Accepted";
    updates[`trips/${tripId}/acceptedDriver`] = acceptedDriver;
    updates[`trips/${tripId}/updatedAt`] = Date.now();

    offersSnapshot.forEach((child) => {

        if (child.key === offerId) {

            updates[
                `offers/${tripId}/${child.key}/status`
            ] = "Accepted";

        }

        else {

            updates[
                `offers/${tripId}/${child.key}/status`
            ] = "Rejected";

        }

    });

    updates[
        `availableTrips/${trip.city}/${trip.category}/${tripId}`
    ] = null;

    await update(

        ref(database),

        updates

    );

    console.log("\n✅ Offer accepted successfully.");

}