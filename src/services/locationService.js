import {
    ref,
    set
} from "firebase/database";

import { database } from "../firebase/firebaseConfig.js";

export async function updateDriverLocation(
    driverId,
    latitude,
    longitude
) {

    await set(

        ref(database, `driverLocations/${driverId}`),

        {
            latitude: Number(latitude),
            longitude: Number(longitude),
            updatedAt: Date.now()
        }

    );

}