import { Image } from 'expo-image';
import React, { Component, useState } from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import Button from './components/Button';
import InputTextCustom from './components/InputTextCustom';

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

export default class SignInOne extends Component {

  
  

  render() {
    return (
      <ImageBackground source={require('../assets/images/onboarding-bg-2.png')} style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 18 }}>
        <Image style={styles.image} source={require("../assets/images/policy.png")}/>
        <View style={styles.inputs}>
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
          <InputTextCustom
            title="Confirmer Mot de passe"
            placeholder="••••••"
            width="100%"
            secure
            height={65}
            value={password}
            onChangeText={setPassword}
          />
          <Text style={{color:'white',marginTop:16,textAlign:'center' }}>⚠️ NdoloPlay est réservé aux 17 ans et plus. En continuant, tu confirmes ton âge et acceptes d’utiliser l’app dans ce cadre. ❤️</Text>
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
            onPress={()=>{}}
          />
        </View>
        <Text style={{ fontSize:12, color:'white', textAlign:'center' }}>En continuant, j’accepte la <Text style={{textDecorationLine: 'underline',color:'#fcc64d'}}>politique de confidentialité de NdoloPlay.</Text> </Text>
      </ImageBackground>
    )
  }
}
const styles = StyleSheet.create({
  image: {
    width: 130,
    height:130,
  },
  inputs: {
    
    flex:1,
    width:'80%',
    alignItems:'center'
  },
  bas: {
    
    width:'80%'
  }
});