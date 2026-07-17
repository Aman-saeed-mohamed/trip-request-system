import { ref, update } from "firebase/database";
import { database } from "../firebase/firebaseConfig.js";

export async function updateTripStatus(
    tripId,
    status
) {

    try {

        const updates = {
            status
        };

        if (status === "In Progress") {
            updates.startedAt = Date.now();
        }

        if (status === "Completed") {
            updates.completedAt = Date.now();
        }

        await update(
            ref(database, `trips/${tripId}`),
            updates
        );

        console.log(`✅ Trip status updated to ${status}`);

    }

    catch (error) {

        console.error(error);

        throw error;

    }

}