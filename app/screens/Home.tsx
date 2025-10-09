import React, { useEffect, useState } from 'react'
import { Text, StyleSheet, View, Pressable, ScrollView, ActivityIndicator } from 'react-native'
import { ImageBackground } from 'expo-image'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Location from 'expo-location'
import * as Updates from 'expo-updates'
import { Toaster, useToast } from '@masumdev/rn-toast'
import Button from '../components/Button'
import ModalCustom from '../components/ModalCustom'
import Bell from '@/assets/images/notification.svg'
import { logAsyncStorage } from '../data/AssyncOpperations'
import Title from '../components/Title'
import User from '../data/user'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '@/FirebaseConfig'
import Loader from '../components/Loader' // ⚙️ ton composant loader custom


export default function HomeScreen() {
  const [isPermissionModalVisible, setPermissionModalVisible] = useState(false)
  const [loading, setLoading] = useState(true) // 🌀 État du loader
  const { showToast } = useToast()

  const [prenom, setPrenom] = useState('')
  const [userId, setUserId] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [quarter, setQuarter] = useState('')

  useEffect(() => {
    const init = async () => {
      await loadUserData()
      await getUserCityAndCountry()
      await createUserIfNotExists()
      await checkForExpoUpdate()
      setLoading(false) 
    }
    init()
  }, [])

  const checkForExpoUpdate = async () => {
    try {
      const update = await Updates.checkForUpdateAsync()
      if (update.isAvailable) {
        console.log('🆕 Nouvelle mise à jour disponible ! Téléchargement...')
        await Updates.fetchUpdateAsync()
        await Updates.reloadAsync()
      } else {
        console.log('✅ Application déjà à jour')
      }
    } catch (error) {
      console.log('❌ Erreur de mise à jour :', error)
    }
  }

  const createUserIfNotExists = async () => {
    try {
      const email = await AsyncStorage.getItem('firebase:authUser:AIzaSyCFN4x1Nt0locefS7sSJ-hZoRqxvNISAtI:[DEFAULT]')
      const prenom = await AsyncStorage.getItem('prenom')
      const whatsapp = await AsyncStorage.getItem('whatsapp')
      const userCity = await AsyncStorage.getItem('userCity')
      const userCountry = await AsyncStorage.getItem('userCountry')
      const userLocation = await AsyncStorage.getItem('userLocation')

      if (!email) return console.warn('⚠️ Aucun email trouvé dans AsyncStorage.')

      const emailParsed = JSON.parse(email)?.email
      const q = query(collection(db, 'userNdolo'), where('email', '==', emailParsed))
      const querySnapshot = await getDocs(q)

      if (!querySnapshot.empty) {
        console.log('✅ Utilisateur déjà existant :', emailParsed)
        return
      }

      console.log('🆕 Aucun utilisateur trouvé, création en cours...')
      const location = userLocation ? JSON.parse(userLocation) : null

      const newUser = new User(
        whatsapp || '',
        prenom || 'Inconnu',
        'Découvrir de nouvelles personnes',
        new Date(),
        'Non spécifié',
        undefined,
        emailParsed || '',
        userCity || '',
        userCountry || '',
        location
      )

      const id = await newUser.createUserInFirestore()
      console.log('🎉 Utilisateur créé avec succès dans Firestore :', id)
    } catch (error) {
      console.error('❌ Erreur dans createUserIfNotExists :', error)
    }
  }

  const getUserCityAndCountry = async () => {
    try {
      const storedLocation = await AsyncStorage.getItem('userLocation')
      let coords

      if (storedLocation) {
        coords = JSON.parse(storedLocation)
        if (!coords?.latitude || !coords?.longitude) coords = null
      }

      if (!coords) {
        const { status } = await Location.requestForegroundPermissionsAsync()
        if (status !== 'granted') {
          setPermissionModalVisible(true)
          return
        }

        const currentLocation = await Location.getCurrentPositionAsync({})
        coords = {
          latitude: currentLocation.coords.latitude,
          longitude: currentLocation.coords.longitude,
        }
        await AsyncStorage.setItem('userLocation', JSON.stringify(coords))
      }

      const [place] = await Location.reverseGeocodeAsync({
        latitude: coords.latitude,
        longitude: coords.longitude,
      })

      if (place) {
        const countryName = place.country || 'Pays inconnu'
        const cityName = place.city || place.region || 'Ville inconnue'
        const quarterName = place.district || place.subregion || 'Quartier inconnu'

        await AsyncStorage.setItem('userCountry', countryName)
        await AsyncStorage.setItem('userCity', cityName)
        await AsyncStorage.setItem('userQuarter', quarterName)

        setCountry(countryName)
        setCity(cityName)
        setQuarter(quarterName)

        console.log('📍 Localisation détectée :', countryName, cityName, quarterName)
      }
    } catch (error) {
      console.error('Erreur localisation :', error)
    }
  }

  const loadUserData = async () => {
    try {
      const prenomVal = await AsyncStorage.getItem('prenom')
      const userIdVal = await AsyncStorage.getItem('userId')
      const whatsappVal = await AsyncStorage.getItem('whatsapp')
      const cityVal = await AsyncStorage.getItem('userCity')
      const countryVal = await AsyncStorage.getItem('userCountry')
      const quarterVal = await AsyncStorage.getItem('userQuarter')

      if (prenomVal) setPrenom(prenomVal)
      if (userIdVal) setUserId(userIdVal)
      if (whatsappVal) setWhatsapp(whatsappVal)
      if (cityVal) setCity(cityVal)
      if (countryVal) setCountry(countryVal)
      if (quarterVal) setQuarter(quarterVal)
    } catch (error) {
      console.error('Erreur chargement AsyncStorage :', error)
    }
  }

  if (loading) {
    // 🌀 Loader pendant la préparation des données
    return <Loader text="Chargement de votre profil..." visible={true} />
  }

  return (
    <ImageBackground source={require('../../assets/images/MenuBg.png')} style={styles.container}>
      <ScrollView
        style={{ width: '100%' }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ alignItems: 'center' }}
      >
        <View style={styles.header}>
          <Text style={styles.text}>
            <Text style={{ fontWeight: 'bold' }}>Bienvenu</Text> {prenom || ''}
          </Text>
          <Bell width={35} height={35} />
        </View>

        <View style={styles.socialSection}>
          <Title title="Socialisation" />
          <Text style={styles.infoText}>
            Salut {prenom || 'utilisateur'} ! On voit que tu te trouves actuellement à {city}, {quarter} 😄.
            Veux-tu qu’on te propose des amis à proximité ?
          </Text>
          <Button
            width="100%"
            title="Voir les profils proches"
            onPress={() => showToast('en cours de développement 🚧', 'info')}
            style={{ marginTop: 15 }}
          />
        </View>

        <View style={styles.playSection}>
          <Title title="Jeux couples/Adults" />
          <View style={styles.gamesContainer}>
            <Pressable style={styles.imagePress} onPress={() => showToast('en cours de développement 🚧', 'info')}>
              <ImageBackground style={styles.gameCard} source={require('../../assets/images/game1.png')} />
            </Pressable>
            <Pressable style={styles.imagePress} onPress={() => showToast('en cours de développement 🚧', 'info')}>
              <ImageBackground style={styles.gameCard} source={require('../../assets/images/game2.png')} />
            </Pressable>
          </View>
        </View>

        <View style={styles.dateSection}>
          <Title title="Rendez-vous amoureux" />
          <View style={styles.dateContainer}>
            <Pressable style={styles.imagePress} onPress={() => showToast('en cours de développement 🚧', 'info')}>
              <ImageBackground style={styles.dateCard} source={require('../../assets/images/parc.jpeg')} />
            </Pressable>
          </View>
        </View>

        <ModalCustom
          visible={isPermissionModalVisible}
          onClose={() => setPermissionModalVisible(false)}
          text="Impossible d’accéder à ta position 😅. Active la localisation pour une meilleure expérience."
          image={require('../../assets/images/logo.png')}
          confirmText="Ok"
          showCancelButton={false}
        />
        <Toaster />
      </ScrollView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingHorizontal: 28, paddingTop: 10 },
  header: { width: '100%', height: 60, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  text: { fontSize: 18, fontWeight: '600' },
  infoText: { fontFamily: 'Montserrat', fontSize: 12, color: '#555', marginTop: 8 },
  playSection: { width: '100%', paddingTop: 30 },
  socialSection: { width: '100%', marginTop: 10 },
  gamesContainer: { marginTop: 16, flexDirection: 'row', justifyContent: 'space-between', gap: 6 },
  imagePress: { flex: 1, width: '48%', borderRadius: 20, overflow: 'hidden' },
  gameCard: { width: '100%', height: 120 },
  dateSection: { width: '100%', marginVertical: 32 },
  dateContainer: { marginTop: 16, flexDirection: 'row', flexWrap: 'wrap' },
  dateCard: { width: '100%', height: 250 },
})
