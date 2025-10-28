// src/data/seedFirestore.ts
import { db } from "@/services/firebase";
import { collection, addDoc } from "firebase/firestore";
import careers from "./careers.json";
import resources from "./resources.json";

export async function seedFirestore() {
  try {
    // Add careers
    const careersCol = collection(db, "careers");
    for (const career of careers) {
      await addDoc(careersCol, career);
    }

    // Add resources
    const resCol = collection(db, "resources");
    for (const res of resources) {
      await addDoc(resCol, res);
    }

    console.log("Firestore seeded successfully.");
  } catch (err) {
    console.error("Error seeding Firestore:", err);
  }
}
