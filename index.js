import { ask, closeInput } from "./src/menu/input.js";
import { showMainMenu } from "./src/menu/mainMenu.js";

import {
    loginController,
    registerController
} from "./src/controllers/authController.js";

async function main() {

    while (true) {

        showMainMenu();

        const choice = await ask("Choose: ");

        switch (choice) {

            case "1":
                await loginController();
                break;

            case "2":
                await registerController();
                break;

            case "3":
                closeInput();
                process.exit(0);

            default:
                console.log("\nInvalid choice.");
                await ask("\nPress Enter...");
        }

    }

}

main();