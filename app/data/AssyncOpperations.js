import AsyncStorage from "@react-native-async-storage/async-storage";

// ➕ Sauvegarder une donnée unitaire
export const saveItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
    console.log(`${key} enregistré : ${value}`);
  } catch (error) {
    console.error(`Erreur lors de la sauvegarde de ${key}:`, error);
  }
};

// 🔍 Récupérer une donnée
export const getItem = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.error(`Erreur lors de la lecture de ${key}:`, error);
  }
};

// 🗑️ Supprimer une donnée
export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    console.log(`${key} supprimé`);
  } catch (error) {
    console.error(`Erreur lors de la suppression de ${key}:`, error);
  }
};

export const logAsyncStorage = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const stores = await AsyncStorage.multiGet(keys);

    console.log('📦 --- Contenu complet de AsyncStorage ---');
    stores.forEach(([key, value]) => {
      console.log(`${key}:`, value);
    });
    console.log('----------------------------------------');
  } catch (error) {
    console.error('❌ Erreur lors de la lecture d’AsyncStorage:', error);
  }
};

export const clearUserData = async () => {
  const keys = ["email", "phone", "reason", "birthDate", "gender", "idUser"];
  await AsyncStorage.multiRemove(keys);
  console.log("Données temporaires supprimées !");
};
