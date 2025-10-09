import {
    addDoc,
    collection,
    doc,
    getDoc,
    serverTimestamp,
    updateDoc
} from "firebase/firestore";
import { db } from "../../FirebaseConfig";

export default class User {
  // 🔹 Informations de base
  phone: string;
  userName: string;
  reason: string;
  birthDate: Date;
  gender: string;
  idUser?: string;
  email?: string;
  city?: string;
  country?: string;
  location?: { latitude: number; longitude: number };
  

  // 🔹 Informations supplémentaires
  height?: number;
  weight?: number;
  bodyType?: string;
  residence?: string;
  livingSituation?: string;
  temperament?: string;
  hobbies?: string[];
  style?: string;
  relationshipGoal?: string;
  openToThreesome?: string;
  bodyPreference?: string;
  values?: string[];
  languages?: string[];
  distancePreference?: string;

  constructor(
    phone: string,
    userName: string,
    reason: string,
    birthDate: Date,
    gender: string,
    idUser?: string,
    email?: string,
    city?: string,
    country?: string,
    location?: { latitude: number; longitude: number }
    
  ) {
    this.phone = phone;
    this.userName = userName;
    this.reason = reason;
    this.birthDate = birthDate;
    this.gender = gender;
    this.idUser = idUser;
    this.email = email;
    this.city = city;
    this.country = country;
    this.location = location
  }

  // 🔹 Calcul automatique de l'âge
  getAge(): number {
    const today = new Date();
    let age = today.getFullYear() - this.birthDate.getFullYear();
    const monthDiff = today.getMonth() - this.birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < this.birthDate.getDate())
    ) {
      age--;
    }
    return age;
  }

  // 🔹 Crée un utilisateur dans Firestore
  async createUserInFirestore(): Promise<string | null> {
    try {
      const docRef = await addDoc(collection(db, "userNdolo"), {
        phone: this.phone,
        userName: this.userName,
        reason: this.reason,
        birthDate: this.birthDate,
        gender: this.gender,
        createdAt: serverTimestamp(),
        email: this.email || null,
        city: this.city || null,
        country: this.country || null,
        location: this.location || null
      });

      this.idUser = docRef.id;
      console.log("✅ Utilisateur créé avec ID :", docRef.id);
      return docRef.id;
    } catch (error) {
      console.error("❌ Erreur lors de la création de l'utilisateur :", error);
      return null;
    }
  }

  // 🔹 Met à jour le profil utilisateur
  async updateUserProfile(additionalData: Partial<User>): Promise<void> {
    if (!this.idUser) {
      console.warn("⚠️ Impossible de mettre à jour : idUser manquant");
      return;
    }

    try {
      const userDoc = doc(db, "userNdolo", this.idUser);
      await updateDoc(userDoc, {
        ...additionalData,
        updatedAt: serverTimestamp(),
      });

      Object.assign(this, additionalData);
      console.log("✅ Profil mis à jour avec succès !");
    } catch (error) {
      console.error("❌ Erreur lors de la mise à jour du profil :", error);
    }
  }

  // 🔹 Récupère le profil complet d'un utilisateur par son ID
  static async getProfile(idUser: string): Promise<User | null> {
    try {
      const userDoc = await getDoc(doc(db, "userNdolo", idUser));

      if (!userDoc.exists()) {
        console.warn("⚠️ Aucun utilisateur trouvé pour cet ID :", idUser);
        return null;
      }

      const data = userDoc.data();

      // ⚙️ Crée une instance User avec les infos principales
      const user = new User(
        data.phone || "",
        data.userName || "",
        data.reason || "",
        data.birthDate ? new Date(data.birthDate.seconds * 1000) : new Date(),
        data.gender || "",
        data.photo || ""
      );

      // 🔁 Copie toutes les autres propriétés optionnelles
      user.idUser = idUser;
      user.height = data.height;
      user.weight = data.weight;
      user.bodyType = data.bodyType;
      user.residence = data.residence;
      user.livingSituation = data.livingSituation;
      user.temperament = data.temperament;
      user.hobbies = data.hobbies || [];
      user.style = data.style;
      user.relationshipGoal = data.relationshipGoal;
      user.openToThreesome = data.openToThreesome;
      user.bodyPreference = data.bodyPreference;
      user.values = data.values || [];
      user.languages = data.languages || [];
      user.distancePreference = data.distancePreference;

      console.log("✅ Profil récupéré :", user);
      return user;
    } catch (error) {
      console.error("❌ Erreur lors de la récupération du profil :", error);
      return null;
    }
  }
}
