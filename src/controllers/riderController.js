import { ask } from "../menu/input.js";

import { showRiderMenu } from "../menu/riderMenu.js";

import { getCurrentUser } from "../services/authService.js";

import { createTrip } from "../services/tripService.js";

import { getTripsByRider } from "../services/tripService.js";

import {
    getOffers,
    acceptOffer
} from "../services/offerService.js";

export async function riderController() {

    while (true) {

        showRiderMenu();

        const choice = await ask("Choose: ");

        switch (choice) {

            case "1":
                await createTripController();
            break;

            case "2":
                await viewOffersController();
            break;

            case "3":
                return;
            default:

                console.log("\nInvalid Choice");

                await ask("\nPress Enter...");

        }

    }

}

async function createTripController() {

    console.clear();

    console.log("========== CREATE TRIP ==========\n");

    const pickup = await ask("Pickup: ");
    const destination = await ask("Destination: ");
    const city = await ask("City: ");

    console.log("\nCategory");
    console.log("1. Standard");
    console.log("2. Premium");

    const choice = await ask("Choose: ");

    const category =
        choice === "2"
            ? "Premium"
            : "Standard";

    try {

        const user = getCurrentUser();

        const tripId = await createTrip(
            user.uid,
            pickup,
            destination,
            city,
            category
        );

        console.log("\n✅ Trip Created Successfully");
        console.log(`Trip ID: ${tripId}`);

    } catch (error) {

        console.log(`\n❌ ${error.message}`);

    }

    await ask("\nPress Enter...");
}

async function viewOffersController() {

    console.clear();

    console.log("========== MY TRIPS ==========\n");

    try {

        const user = getCurrentUser();

        const trips = await getTripsByRider(user.uid);

        if (trips.length === 0) {

            console.log("You have no trips.");

            await ask("\nPress Enter...");
            return;

        }

        trips.forEach((trip, index) => {

            console.log(`${index + 1}.`);

            console.log(`${trip.pickup} ➜ ${trip.destination}`);

            console.log(`Status: ${trip.status}`);

            console.log();

        });

        const selected = Number(
            await ask("Choose Trip: ")
        );

        if (
            selected < 1 ||
            selected > trips.length
        ) {

            console.log("\nInvalid choice.");

            await ask("\nPress Enter...");
            return;

        }

        const tripId = trips[selected - 1].id;

        const offers = await getOffers(tripId);

        console.clear();

        console.log("========== OFFERS ==========\n");

        if (offers.length === 0) {

            console.log("No offers yet.");

            await ask("\nPress Enter...");
            return;

        }

        offers.forEach((offer, index) => {

            console.log(`${index + 1}.`);

            console.log(`Driver : ${offer.driverId}`);
            console.log(`Price  : ${offer.price}`);
            console.log(`Status : ${offer.status}`);

            console.log();

        });

        const offerChoice = Number(
            await ask("Choose Offer: ")
        );

        if (
            offerChoice < 1 ||
            offerChoice > offers.length
        ) {

            console.log("\nInvalid choice.");

            await ask("\nPress Enter...");
            return;

        }

        await acceptOffer(
            tripId,
            offers[offerChoice - 1].id
        );

        console.log("\n✅ Offer accepted.");

    }

    catch (error) {

        console.log("\n❌ " + error.message);

    }

    await ask("\nPress Enter...");

}