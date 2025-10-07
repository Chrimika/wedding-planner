import { useFonts } from 'expo-font';
import { Image } from 'expo-image';
import React, { useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View
} from 'react-native';
import BottomSheetCustom from '../components/BottomSheetCustom';
import Button from '../components/Button';
import InputTextCustom from '../components/InputTextCustom';
import LoaderCustom from '../components/Loader';
import ModalCustomSimple from '../components/ModalCustomSimple';
import { useNavigation } from 'expo-router';
import Bell from '../../assets/images/notification.svg';
import { auth } from "../../FirebaseConfig";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

export default function OnboardingScreen() {
  const [showModal, setShowModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const [showBottomSheet, setShowBottomSheet] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalMessage, setModalMessage] = useState('Oups un problème est survenu');
  

  const handleLogin = async () => {
    try {
          const user = await createUserWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
          console.error("Erreur lors de l'inscription :", error);
          setModalMessage(error.message || "Une erreur est survenue lors de l'inscription.");
          setShowModal(true);
        }

  }

  const handleConfirm = () => {
    console.log('Action confirmée !');
    setShowModal(true);
  };
  const [fontsLoaded] = useFonts({
    'Aloja': require('../../assets/fonts/Aloja-Light.otf'),
  });

  if (!fontsLoaded) {
    return null; // Ou un loader si tu préfères
  }

  const navigation = useNavigation();
  

  return (
    <ImageBackground source={require('../../assets/images/onboarding-bg.png')} resizeMode='cover' style={styles.container}>
      <View style={styles.header}>
        <Image
          style={styles.image}
          source={require('../../assets/images/logo.png')}
          contentFit="contain"
        />
        <Text style={{ fontFamily: 'Aloja', fontSize: 24, color:'white' }}>
          Ndolo <Text style={{color:'#f6c81c'}}>Play</Text>
        </Text>
        <Text style={{
          fontFamily: 'Montserrat',
          fontSize: 14,
          color:'white',
          textAlign:'center',
          width:'100%',
          marginTop:24,
          
        }}>
          Avec NdoloPlay, découvre ton/ta partenaire ou tes amis sous un nouveau jour à travers des défis, questions et fous rires garantis 😜 !
        </Text>
      </View>
      <View style={styles.login}>
        <InputTextCustom
          title="Email"
          placeholder="Ton email"
          width="100%"
          backgroundColor="#fff"
          height={65}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputTextCustom
          title="Mot de passe"
          placeholder="••••••"
          width="100%"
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
          onPress={() => setShowModal(true)}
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
          onPress={() => {navigation.navigate('SignInOne');}}
        />
      </View>

      <ModalCustomSimple
        visible={showModal}
        onClose={() => setShowModal(false)}
        text={modalMessage}
        image={require('../../assets/images/danger.png')}
        onConfirm={handleConfirm}
      />

      <LoaderCustom
        visible={loader}
      />

      <BottomSheetCustom visible={showBottomSheet} onClose={() => setShowBottomSheet(false)} />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingVertical: 16
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    gap:12
  },
  header: {
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  },
   image: {
    width: 80,
    height:80,
  },
  login: {
    flex:1,
    width: '80%',
    alignItems: 'center',
    marginBottom: 20,
  }
});