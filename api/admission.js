import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { firebaseConfig } from "../firebase-config.js";

const lengths = { name: 100, college: 150, batch: 100, phone: 16 };

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method" });
  }

  const application = {};
  for (const [field, max] of Object.entries(lengths)) {
    const value = req.body?.[field];
    if (typeof value !== "string" || !value.trim() || value.length > max) {
      return res.status(400).json({ error: "invalid-application" });
    }
    application[field] = value.trim();
  }
  if (!/^\+?[0-9]{10,15}$/.test(application.phone)) {
    return res.status(400).json({ error: "invalid-phone" });
  }

  try {
    const name = "admission";
    const app = getApps().find(candidate => candidate.name === name) ?? (() => {
      const credentials = JSON.parse(process.env.FIREBASE_ADMIN_SERVICE_ACCOUNT || "{}");
      if (credentials.project_id !== firebaseConfig.projectId) throw new Error("Firebase project mismatch");
      return initializeApp({ credential: cert(credentials) }, name);
    })();
    await getFirestore(app).collection("applications").add({
      ...application,
      createdAt: new Date().toISOString(),
    });
    return res.status(201).json({ submitted: true });
  } catch (error) {
    console.error("Admission submission failed", error.code || error.name);
    return res.status(503).json({ error: "unavailable" });
  }
}
