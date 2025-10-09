import { useNavigation } from 'expo-router';
import React, { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PhoneInput from 'react-native-phone-number-input';
import uuid from 'react-native-uuid';
import { auth } from '../FirebaseConfig';
import Button from './components/Button';
import InputTextCustom from './components/InputTextCustom';
import LoaderCustom from './components/Loader';
import ModalCustomSimple from './components/ModalCustomSimple';
import { saveItem } from './data/AssyncOpperations';

export default function SignInTwo() {
  const [prenom, setPrenom] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [reason, setReason] = useState('');
  const [gender, setGender] = useState<'Homme' | 'Femme' | ''>('');
  const [modalMessage, setModalMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const navigation = useNavigation();

  const showError = (message: string) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const validateFields = () => {
    if (!prenom.trim() || !whatsapp.trim() || !reason.trim() || !gender.trim()) {
      showError("Merci de remplir tous les champs avant de continuer.");
      return false;
    }

    if (!/^[0-9+ ]{8,15}$/.test(whatsapp)) {
      showError("Numéro WhatsApp invalide. Utilise un format valide ex: +237699123456");
      return false;
    }

    return true;
  };

  const generateUUID = () => {
    return uuid.v4();
  };

  const handleContinue = async () => {
    if (!validateFields()) return;

    setLoader(true);
    try {
      await saveItem("prenom", prenom);
      await saveItem("whatsapp", whatsapp);
      await saveItem("reason", reason);
      await saveItem("gender", gender);
      await saveItem("userId", generateUUID());
      await saveItem("email", auth.currentUser?.email || '');
      await saveItem("profileCompleted", "false");

      setLoader(false);
      navigation.replace("SignInThree"); // prochaine étape
    } catch (error) {
      setLoader(false);
      showError("Une erreur est survenue lors de la sauvegarde. Réessaie.");
      console.error("Erreur AsyncStorage :", error);
    }
  };



  return (
    <ImageBackground
      source={require('../assets/images/onboarding-bg-2.png')}
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 38 }}
    >
      <View style={styles.inputs}>
        <InputTextCustom
          title="Prénom"
          placeholder="Ton prénom"
          width="100%"
          backgroundColor="rgba(255, 255, 255, 0.23)"
          height={65}
          value={prenom}
          onChangeText={setPrenom}
        />

        {/* <InputTextCustom
          title="Numéro WhatsApp"
          placeholder="+237..."
          width="100%"
          backgroundColor="rgba(255, 255, 255, 0.23)"
          height={65}
          keyboardType="phone-pad"
          value={whatsapp}
          onChangeText={setWhatsapp}
        /> */}

        <PhoneInput
          defaultCode="CM"
          value={whatsapp}
          onChangeFormattedText={setWhatsapp}
          countryPickerProps={{ withAlphaFilter: true }}
          layout="first"
          withShadow
          autoFocus
          containerStyle={{
            width: '100%',
            height: 65,
            backgroundColor: 'rgba(255, 255, 255, 0.23)',
            marginTop: 10,
          }}
          textContainerStyle={{ backgroundColor: 'transparent', paddingVertical: 0 }}
        />

        <InputTextCustom
          title="Pourquoi veux-tu utiliser NdoloPlay ?"
          placeholder="Ex: faire des rencontres authentiques, me faire des amis..."
          width="100%"
          backgroundColor="rgba(255, 255, 255, 0.23)"
          height={120}
          value={reason}
          onChangeText={setReason}
          multiline={true}
          
        />

        <Text style={styles.label}>Genre</Text>
        <View style={styles.genderContainer}>
          <TouchableOpacity
            style={[styles.genderButton, gender === 'Homme' && styles.selectedGender]}
            onPress={() => setGender('Homme')}
          >
            <Text style={[styles.genderText, gender === 'Homme' && styles.selectedGenderText]}>
              👨 Homme
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.genderButton, gender === 'Femme' && styles.selectedGender]}
            onPress={() => setGender('Femme')}
          >
            <Text style={[styles.genderText, gender === 'Femme' && styles.selectedGenderText]}>
              👩 Femme
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.infoText}>
          Et qui sait ? Peut-être que tu te feras des super potes ici ! 😎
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
          onPress={handleContinue}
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
    height: 130,
  },
  inputs: {
    flex: 1,
    width: '80%',
    alignItems: 'center',
  },
  bas: {
    width: '80%',
  },
  label: {
    color: 'white',
    alignSelf: 'flex-start',
    marginTop: 10,
    marginBottom: 6,
    fontSize: 15,
    fontWeight: '500',
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  genderButton: {
    flex: 1,
    paddingVertical: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.23)',
    alignItems: 'center',
  },
  genderText: {
    color: '#fff',
    fontSize: 16,
  },
  selectedGender: {
    backgroundColor: '#ee336a',
  },
  selectedGenderText: {
    color: '#fff',
    fontWeight: 'bold',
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
    color: '#fcc64d',
  },
});
