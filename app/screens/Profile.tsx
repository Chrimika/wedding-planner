import { ImageBackground } from 'expo-image'
import React, { Component } from 'react'
import { Text, View } from 'react-native'
import Button from '../components/Button'
import { auth } from "@/FirebaseConfig"
import { getAuth } from 'firebase/auth'
import { router } from "expo-router"
import { clearUserData } from '../data/AssyncOpperations';


export default function ProfileScreen() {

    getAuth().onAuthStateChanged((user) => {
      if (!user) router.replace('/screens/OnboardingScreen')
    })

    const SignOut = () => {
      auth.signOut().then(async () => {
        await clearUserData()
        router.replace('/screens/OnboardingScreen')
      }).catch((error) => {
        console.error("Erreur lors de la déconnexion :", error);
      });
    }
    

    return (
      <ImageBackground source={require('../../assets/images/MenuBg.png')} style={{ flex: 1 }}>
        <Button
          title="Deconnexion"
          width="100%"
          height={60}
          backgroundColor="#ee336a"
          textColor="#fff"
          borderRadius={0}
          borderColor="#000"
          borderWidth={0}
          onPress={SignOut}
        />
      </ImageBackground>
    )
  
}
