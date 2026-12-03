// ==========================================
// Fichier : compter-entree.js
// Incrémente entree-siteleap/statistiques/entree
// - Si le chemin n'existe pas → créé avec valeur 1
// - Si existe → incrémenté de 1
// ==========================================

import admin from "firebase-admin";

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_ADMIN_SECRET)),
        databaseURL: process.env.FIREBASE_DB_URL
    });
}

const db = admin.database();

function reponse(statusCode, objet) {
    return {
        statusCode: statusCode,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(objet)
    };
}

export async function handler(event, context) {
    try {
        await db.ref("entree-siteleap/statistiques/entree")
            .set(admin.database.ServerValue.increment(1));

        return reponse(200, { success: true });
    } catch (error) {
        console.error("Erreur technique dans compter-entree :", error);
        return reponse(500, { success: false, message: "Erreur technique lors de l'incrémentation." });
    }
}
