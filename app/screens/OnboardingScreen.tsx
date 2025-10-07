import { useFonts } from 'expo-font';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import BottomSheetCustom from '../components/BottomSheetCustom';
import Button from '../components/Button';
import InputTextCustom from '../components/InputTextCustom';
import LoaderCustom from '../components/Loader';
import ModalCustomSimple from '../components/ModalCustomSimple';
import { useNavigation } from 'expo-router';
import { auth } from "../../FirebaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function OnboardingScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loader, setLoader] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  const navigation = useNavigation();

  // Affichage d'une erreur dans la modal
  const showError = (message: string) => {
    setModalMessage(message);
    setShowModal(true);
  };

  // Vérification des champs
  const validateFields = () => {
    if (!email.trim() || !password.trim()) {
      showError("Tous les champs doivent être remplis.");
      return false;
    }
    return true;
  };

  // Traduction des erreurs Firebase
  const getFriendlyErrorMessage = (code: string) => {
    switch (code) {
      case 'auth/invalid-email':
        return "Adresse e-mail invalide. Vérifie le format (ex : exemple@mail.com).";
      case 'auth/user-not-found':
        return "Aucun compte trouvé avec cet e-mail. Essaie de t'inscrire.";
      case 'auth/wrong-password':
        return "Mot de passe incorrect. Vérifie tes informations.";
      case 'auth/network-request-failed':
        return "Problème de connexion. Vérifie ta connexion Internet.";
      default:
        return "Une erreur est survenue. Réessaie dans un instant.";
    }
  };

  // Connexion utilisateur
  const handleLogin = async () => {
    if (!validateFields()) return;

    setLoader(true);
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      setLoader(false);
      if (user) navigation.navigate('Main');
    } catch (error: any) {
      setLoader(false);
      const friendly = getFriendlyErrorMessage(error.code);
      showError(friendly);
    }
  };

  const [fontsLoaded] = useFonts({
    'Aloja': require('../../assets/fonts/Aloja-Light.otf'),
  });

  if (!fontsLoaded) return null;

  return (
    <ImageBackground
      source={require('../../assets/images/onboarding-bg.png')}
      resizeMode='cover'
      style={styles.container}
    >
      <View style={styles.header}>
        <Image
          style={styles.image}
          source={require('../../assets/images/logo.png')}
          contentFit="contain"
        />
        <Text style={styles.logoText}>
          Ndolo <Text style={{ color: '#f6c81c' }}>Play</Text>
        </Text>
        <Text style={styles.introText}>
          Avec NdoloPlay, découvre ton/ta partenaire ou tes amis sous un nouveau jour à travers des défis, questions et fous rires garantis 😜 !
        </Text>
      </View>

      <View style={styles.login}>
        <InputTextCustom
          title="Email"
          placeholder="Ton email"
          width="100%"
          backgroundColor='rgba(255, 255, 255, 0.23)'
          height={65}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputTextCustom
          title="Mot de passe"
          placeholder="••••••"
          width="100%"
          backgroundColor='rgba(255, 255, 255, 0.23)'
          secure
          height={65}
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Connexion"
          width="80%"
          height={60}
          backgroundColor="#ee336a"
          textColor="#fff"
          borderRadius={0}
          borderColor="#000"
          borderWidth={0}
          onPress={handleLogin}
        />

        <Button
          title="Je suis nouveau"
          width="80%"
          height={60}
          backgroundColor="#ee336a"
          textColor="#fff"
          borderRadius={0}
          borderColor="#000"
          borderWidth={0}
          onPress={() => navigation.navigate('SignInOne')}
        />
      </View>

      <ModalCustomSimple
        visible={showModal}
        onClose={() => setShowModal(false)}
        text={modalMessage}
        image={require('../../assets/images/danger.png')}
      />

      <LoaderCustom visible={loader} />

      <BottomSheetCustom visible={showBottomSheet} onClose={() => setShowBottomSheet(false)} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 42,
  },
  header: {
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 80,
    height: 80,
  },
  logoText: {
    fontFamily: 'Aloja',
    fontSize: 24,
    color: 'white',
  },
  introText: {
    fontFamily: 'Montserrat',
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
    width: '100%',
    marginTop: 24,
  },
  login: {
    flex: 1,
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    gap: 12,
  },
});
