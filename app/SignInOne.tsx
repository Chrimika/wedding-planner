import { Image } from 'expo-image';
import { useNavigation } from 'expo-router';
import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { auth } from "../FirebaseConfig";
import Button from './components/Button';
import InputTextCustom from './components/InputTextCustom';
import LoaderCustom from './components/Loader';
import ModalCustomSimple from './components/ModalCustomSimple';
import { saveItem } from './data/AssyncOpperations';

export default function SignInOne() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [loader, setLoader] = useState(false);
  const navigation = useNavigation();

  const showError = (message: string) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const validateFields = () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      showError("Tous les champs doivent être remplis.");
      return false;
    }
    if (password.length < 6) {
      showError("Le mot de passe doit contenir au moins 6 caractères.");
      return false;
    }
    if (password !== confirmPassword) {
      showError("Les mots de passe ne correspondent pas.");
      return false;
    }
    return true;
  };

  const getFriendlyErrorMessage = (code: string) => {
    switch (code) {
      case 'auth/invalid-email':
        return "L’adresse e-mail saisie est invalide. Vérifie le format (ex : exemple@mail.com).";
      case 'auth/email-already-in-use':
        return "Cette adresse e-mail est déjà utilisée. Essaie de te connecter.";
      case 'auth/weak-password':
        return "Le mot de passe est trop faible. Il doit contenir au moins 6 caractères.";
      case 'auth/network-request-failed':
        return "Problème de connexion. Vérifie ta connexion Internet et réessaie.";
      default:
        return "Une erreur est survenue. Merci de réessayer.";
    }
  };

  const handleSignUp = async () => {
    if (!validateFields()) return;

    setLoader(true);
    try {
      const user = await createUserWithEmailAndPassword(auth, email, password);
      setLoader(false);
      await saveItem("email", email);
      if (user) navigation.replace('SignInTwo');
    } catch (error: any) {
      setLoader(false);
      const friendly = getFriendlyErrorMessage(error.code);
      showError(friendly);
    }
  };

  

  return (
    <ImageBackground
      source={require('../assets/images/onboarding-bg-2.png')}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 38 }}
    >
      <Image style={styles.image} source={require("../assets/images/policy.png")} />

      <View style={styles.inputs}>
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

        <InputTextCustom
          title="Confirmer Mot de passe"
          placeholder="••••••"
          width="100%"
          backgroundColor='rgba(255, 255, 255, 0.23)'
          secure
          height={65}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <Text style={styles.infoText}>
          ⚠️ NdoloPlay est réservé aux 17 ans et plus. En continuant, tu confirmes ton âge et acceptes d’utiliser l’app dans ce cadre. ❤️
        </Text>
      </View>

      <View style={styles.bas}>
        <Button
          title="Continuer"
          width="100%"
          height={60}
          backgroundColor="#ee336a"
          textColor="#fff"
          borderRadius={0}
          borderColor="#000"
          borderWidth={0}
          onPress={handleSignUp}
        />
      </View>

      <Text style={styles.footerText}>
        En continuant, j’accepte la{' '}
        <Text style={styles.underlineText}>politique de confidentialité de NdoloPlay.</Text>
      </Text>

      <ModalCustomSimple
        visible={showModal}
        onClose={() => setShowModal(false)}
        text={modalMessage}
        image={require('../assets/images/danger.png')}
      />

      <LoaderCustom visible={loader} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 130,
    height: 130
  },
  inputs: 
  { flex: 1,
    width: '80%',
    alignItems: 'center' 
  },
  bas: {
    width: '80%' 
  },
  infoText: { 
    color: 'white', 
    marginTop: 24, 
    textAlign: 'center',
  },
  footerText: { 
    fontSize: 12, 
    color: 'white', 
    textAlign: 'center',
    marginTop: 8,
  },
  underlineText: { 
    textDecorationLine: 'underline', 
    color: '#fcc64d' 
  },
});
