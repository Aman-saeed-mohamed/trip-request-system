import {
    ref,
    onChildAdded,
    onChildRemoved,
    off
} from "firebase/database";

import { database } from "../firebase/firebaseConfig.js";

import { get } from "firebase/database";

export function listenAvailableTrips(

    city,
    category,
    onTripAdded,
    onTripRemoved

) {

    const tripsRef = ref(
        database,
        `availableTrips/${city}/${category}`
    );

    onChildAdded(

        tripsRef,

        async (snapshot) => {

    const tripId = snapshot.key;

    const tripSnapshot = await get(
        ref(database, `trips/${tripId}`)
    );

    if (tripSnapshot.exists()) {

        onTripAdded({

            id: tripId,

            ...tripSnapshot.val()

        });

    }

}

    );

    onChildRemoved(

        tripsRef,

        (snapshot) => {

            onTripRemoved(
                snapshot.key
            );

        }

    );

    return () => off(tripsRef);

}