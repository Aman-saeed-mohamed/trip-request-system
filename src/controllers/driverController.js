import { ask } from "../menu/input.js";
import { showDriverMenu } from "../menu/driverMenu.js";

import { getCurrentUser } from "../services/authService.js";
import { getAvailableTrips } from "../services/tripService.js";
import { submitOffer } from "../services/offerService.js";
import { listenAvailableTrips } from "../services/listenerService.js";
import { updateDriverLocation } from "../services/locationService.js";

export async function driverController() {

    while (true) {

        showDriverMenu();

        const choice = await ask("Choose: ");

        switch (choice) {

            case "1":
                await listenTripsController();
                break;

            case "2":
                await submitOfferController();
                break;

            case "3":
                await updateLocationController();
                break;

            case "4":
                return;

            default:
                console.log("\n❌ Invalid Choice");
                await ask("\nPress Enter...");
        }
    }
}

async function listenTripsController() {

    console.clear();

    console.log("========== REAL-TIME TRIPS ==========\n");

    const city = await ask("City: ");

    console.log("\nCategory");
    console.log("1. Standard");
    console.log("2. Premium");

    const categoryChoice = await ask("Choose: ");

    const category =
        categoryChoice === "2"
            ? "Premium"
            : "Standard";

    console.log("\nListening...\n");

    const stopListening = listenAvailableTrips(

        city,

        category,

        (trip) => {

            console.log("\n========== NEW TRIP ==========\n");

            console.log(`Trip ID     : ${trip.id}`);
            console.log(`Pickup      : ${trip.pickup}`);
            console.log(`Destination : ${trip.destination}`);
            console.log(`Category    : ${trip.category}`);
            console.log(`Status      : ${trip.status}`);

            console.log();

        },

        (tripId) => {

            console.log(`\n➖ Trip Removed: ${tripId}`);

        }

    );

    await ask("\nPress Enter to stop listening...");

    stopListening();
}

async function submitOfferController() {

    console.clear();

    console.log("========== SUBMIT OFFER ==========\n");

    const city = await ask("City: ");

    console.log("\nCategory");
    console.log("1. Standard");
    console.log("2. Premium");

    const categoryChoice = await ask("Choose: ");

    const category =
        categoryChoice === "2"
            ? "Premium"
            : "Standard";

    try {

        const trips = await getAvailableTrips(city, category);

        if (trips.length === 0) {

            console.log("\nNo available trips.");

            await ask("\nPress Enter...");
            return;

        }

        console.log();

        trips.forEach((trip, index) => {

            console.log(
                `${index + 1}. ${trip.pickup} ➜ ${trip.destination}`
            );

        });

        console.log();

        const selected = Number(
            await ask("Select Trip: ")
        );

        if (
            selected < 1 ||
            selected > trips.length
        ) {

            console.log("\nInvalid selection.");

            await ask("\nPress Enter...");
            return;

        }

        const price = await ask("Price: ");

        const user = getCurrentUser();

        const offerId = await submitOffer(

            trips[selected - 1].id,

            user.uid,

            price

        );

        console.log("\n✅ Offer Submitted Successfully");

        console.log("Offer ID:", offerId);

    }

    catch (error) {

        console.log("\n❌ " + error.message);

    }

    await ask("\nPress Enter...");
}

async function updateLocationController() {

    console.clear();

    console.log("========== UPDATE DRIVER LOCATION ==========\n");

    const latitude = await ask("Latitude: ");

    const longitude = await ask("Longitude: ");

    try {

        const user = getCurrentUser();

        await updateDriverLocation(

            user.uid,

            latitude,

            longitude

        );

        console.log("\n✅ Location updated successfully.");

    }

    catch (error) {

        console.log("\n❌ " + error.message);

    }

    await ask("\nPress Enter...");

}