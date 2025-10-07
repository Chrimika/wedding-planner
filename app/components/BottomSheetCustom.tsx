import React, { useEffect, useRef } from 'react';
import { Animated, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const BottomSheetCustom: React.FC<{ visible: boolean; onClose: () => void }> = ({ visible, onClose }) => {
  const slideAnim = useRef(new Animated.Value(0)).current; // animation verticale

  useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  // on calcule la position du bottom sheet selon l’état
  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [300, 0], // part du bas de l’écran vers le haut
  });

  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent>
      <View style={styles.overlay}>
        {/* zone de clic pour fermer */}
        <TouchableOpacity style={styles.overlayTouchable} onPress={onClose} />

        {/* le bottom sheet animé */}
        <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
          <View style={styles.handle} />

          <Text style={styles.title}>Ceci est un Bottom Sheet 🎉</Text>
          <Text style={styles.subtitle}>Tu peux y mettre ce que tu veux !</Text>

          <TouchableOpacity onPress={onClose} style={styles.button}>
            <Text style={styles.buttonText}>Fermer</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  overlayTouchable: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#ccc',
    borderRadius: 2,
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 10,
    textAlign: 'center',
    color: '#666',
  },
  button: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#eee',
    borderRadius: 10,
  },
  buttonText: {
    fontWeight: '500',
  },
});

export default BottomSheetCustom;
