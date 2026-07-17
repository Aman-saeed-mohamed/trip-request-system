import { ask } from "../menu/input.js";

import { riderController } from "./riderController.js";
import { driverController } from "./driverController.js";
import {
    register,
    login,
    logout,
    getCurrentUser,
    getUserRole
} from "../services/authService.js";

import { showDriverMenu } from "../menu/driverMenu.js";
import { showRiderMenu } from "../menu/riderMenu.js";
import { startDriverPresence } from "../services/presenceService.js";

export async function registerController() {

    console.clear();

    console.log("========== REGISTER ==========\n");

    const email = await ask("Email: ");

    const password = await ask("Password: ");

    console.log("\nSelect Role");

    console.log("1. Rider");
    console.log("2. Driver");

    const choice = await ask("\nChoose: ");

    const role = choice === "2"
        ? "driver"
        : "rider";

    try {

        await register(
            email,
            password,
            role
        );

        console.log("\n✅ Registration successful.");

    }

    catch (error) {

        console.log("\n❌ " + error.message);

    }

    await ask("\nPress Enter...");
}

export async function loginController() {

    console.clear();

    console.log("========== LOGIN ==========\n");

    const email = await ask("Email: ");

    const password = await ask("Password: ");

    try {

        await login(
            email,
            password
        );

        const user =
            getCurrentUser();

        const role =
            await getUserRole(
                user.uid
            );

        if (role === "driver") {

            startDriverPresence(user.uid);

            await driverController();

        }
        else {

            await riderController();

        }

            await logout();

    }
    catch (error) {

        console.log("\n❌ " + error.message);

        await ask("\nPress Enter...");

    }

}