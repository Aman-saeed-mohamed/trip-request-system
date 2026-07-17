import { ask } from "./input.js";

import { getCurrentUser } from "../services/authService.js";

import { createTrip } from "../services/tripService.js";

export async function createTripMenu() {

    console.clear();

    console.log("========== CREATE TRIP ==========\n");

    const pickup =
        await ask("Pickup: ");

    const destination =
        await ask("Destination: ");

    const city =
        await ask("City: ");

    console.log();

    console.log("Category");

    console.log("1. Standard");

    console.log("2. Premium");

    const categoryChoice =
        await ask("\nChoose: ");

    const category =
        categoryChoice === "2"
            ? "Premium"
            : "Standard";

    const user =
        getCurrentUser();

    const tripId =
        await createTrip(

            user.uid,

            pickup,

            destination,

            city,

            category

        );

    console.log("\nTrip Created Successfully");

    console.log("Trip ID:", tripId);

    await ask("\nPress Enter...");

}