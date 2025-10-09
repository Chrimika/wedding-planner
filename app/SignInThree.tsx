import { Image } from 'expo-image';
import { useNavigation } from 'expo-router';
import React, { useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  Platform,
  TouchableOpacity,
} from 'react-native';
import Button from './components/Button';
import LoaderCustom from './components/Loader';
import ModalCustomSimple from './components/ModalCustomSimple';
import { saveItem } from './data/AssyncOpperations';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as Location from 'expo-location';


export default function SignInThree() {
  const [date, setDate] = useState(new Date(2008, 0, 1));
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [loader, setLoader] = useState(false);
  const navigation = useNavigation();

  const showError = (message: string) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) setDate(selectedDate);
  };

  const handleContinue = async () => {
    if (!date) {
      showError("Merci de sélectionner ta date de naissance.");
      return;
    }

    setLoader(true);

    try {
      
      await saveItem('birthDate', date.toISOString());
      const location = await getUserLocation();
      await saveItem('userLocation', location);

      setLoader(false);

      // 4️⃣ On continue vers la prochaine étape
      navigation.replace('Main');
    } catch (error) {
      setLoader(false);
      showError('Une erreur est survenue lors de la sauvegarde. Réessaie.');
      console.error('Erreur lors de la sauvegarde :', error);
    }
  };

  // 🔹 Fonction pour récupérer la localisation
  const getUserLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        console.log('Permission localisation refusée ❌');
        return { status: 'denied' };
      }

      let location = await Location.getCurrentPositionAsync({});
      console.log('Localisation récupérée ✅ :', location);

      // On stocke uniquement ce qui est utile
      const data = {
        status: 'granted',
        coords: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        timestamp: location.timestamp,
      };

      return data;
    } catch (err) {
      console.warn('Erreur de localisation ⚠️ :', err);
      return { status: 'error' };
    }
  };

  return (
    <ImageBackground
      source={require('../assets/images/onboarding-bg-4.png')}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.label}>Quelle est ta date de naissance ?</Text>

        <TouchableOpacity
          style={styles.datePickerButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateText}>{date.toDateString()}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            maximumDate={new Date()}
            onChange={onChangeDate}
            style={styles.picker}
          />
        )}

        <Text style={styles.infoText}>Autorise ta position après cette étape, comme ça on te montre des profils autour de toi. Rien d’intrusif, juste pour rendre NdoloPlay encore plus fun 💕</Text>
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
        <Text style={styles.underlineText}>
          politique de confidentialité de NdoloPlay.
        </Text>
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
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 38,
  },
  content: {
    flex: 1,
    width: '80%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  datePickerButton: {
    width: '100%',
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.23)',
    alignItems: 'center',
    marginBottom: 24,
  },
  dateText: {
    color: 'white',
    fontSize: 16,
  },
  picker: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.23)',
    marginBottom: 24,
  },
  infoText: {
    color: 'white',
    textAlign: 'center',
    marginTop: 12,
  },
  bas: {
    width: '80%',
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
