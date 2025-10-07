import React from 'react';
import { Image, ImageSourcePropType, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface ModalCustomSimpleProps {
  visible: boolean;
  onClose: () => void;
  text?: string;
  image?: ImageSourcePropType;
  onConfirm?: () => void;
}

const ModalCustomSimple: React.FC<ModalCustomSimpleProps> = ({ visible, onClose, text, image, onConfirm }) => {
  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          {image && <Image source={image} style={styles.image} />}
          {text && <Text style={styles.text}>{text}</Text>}
          <View style={styles.buttons}>
            <TouchableOpacity onPress={onClose} style={styles.button}>
              <Text style={{color:'#fff'}}>Compris</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  container: {
    width: '80%',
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
    backgroundColor: '#ee336a',
    color:'#fff'
  },
});

export default ModalCustomSimple;
