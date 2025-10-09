import LottieView from 'lottie-react-native';
import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

interface LoaderCustomProps {
  visible: boolean;
  text?: string;
}

const LoaderCustom: React.FC<LoaderCustomProps> = ({ visible, text }) => {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <LottieView
            source={require('../../assets/animations/ndoloLoader.json')}
            autoPlay
            loop
            style={{
            width: 40,
              height: 40,
            }}
          />
          <Text style={{ fontFamily: 'Montserrat', fontSize: 9, color: 'black' }}>{text || 'Chargement...'}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject, // <-- couvre tout l'écran
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  container: {
    width: '35%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 80,
    marginBottom: 15,
    borderRadius: 8,
  },
  text: {
    textAlign: 'center',
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    gap: 15,
  },
  button: {
    padding: 10,
    backgroundColor: '#ddd',
    borderRadius: 6,
  },
});

export default LoaderCustom;
