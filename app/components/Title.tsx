import LottieView from 'lottie-react-native';
import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';

interface TitleProps {
  title: string;
}

const Title: React.FC<TitleProps> = ({ title }) => {
  return (
    // <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
    //   <View style={styles.overlay}>
    //     <View style={styles.container}>
    //       <LottieView
    //         source={require('../../assets/animations/ndoloLoader.json')}
    //         autoPlay
    //         loop
    //         style={{
    //         width: 40,
    //           height: 40,
    //         }}
    //       />
    //       <Text style={{ fontFamily: 'Montserrat', fontSize: 9, color: 'black' }}>Chargement...</Text>
    //     </View>
    //   </View>
    // </Modal>
    <View style={styles.container}>
      <View style={styles.iconContainer}></View>
      <Text style={{ fontFamily: 'Montserrat-SemiBold', fontSize: 22, fontWeight: '600', }}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    gap:6,
    alignItems:'center',
  },
  iconContainer: {
    width: 6,
    height: 25,
    backgroundColor: '#ee336a',
  }
});

export default Title;
