import {
    ref,
    set,
    onValue,
    onDisconnect,
    serverTimestamp
} from "firebase/database";

import { database } from "../firebase/firebaseConfig.js";

export function startDriverPresence(driverId) {

    const connectedRef = ref(database, ".info/connected");

    const presenceRef = ref(
        database,
        `presence/${driverId}`
    );

    onValue(connectedRef, async (snapshot) => {

        if (snapshot.val() === false) {
            return;
        }

        await onDisconnect(presenceRef).set({

            online: false,
            lastSeen: serverTimestamp()

        });

        await set(presenceRef, {

            online: true,
            lastSeen: serverTimestamp()

        });

    });

}