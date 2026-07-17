import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";

import {
    ref,
    set,
    get
} from "firebase/database";

import { auth, database } from "../firebase/firebaseConfig.js";

let currentUser = null;

export async function register(email, password, role) {

    const credential =
        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

    const uid = credential.user.uid;

    await set(
        ref(database, `users/${uid}`),
        {
            email,
            role
        }
    );

    currentUser = credential.user;

    return credential.user;

}

export async function login(email, password) {

    const credential =
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

    currentUser = credential.user;

    return credential.user;

}

export async function logout() {

    await signOut(auth);

    currentUser = null;

}

export async function getUserRole(uid) {

    const snapshot =
        await get(
            ref(database, `users/${uid}/role`)
        );

    if (!snapshot.exists()) {

        return null;

    }

    return snapshot.val();

}

export function getCurrentUser() {

    return currentUser;

}