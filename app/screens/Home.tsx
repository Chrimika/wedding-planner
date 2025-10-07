import React, { Component, useEffect, useState } from 'react'
import { Linking, Text, View } from 'react-native'
import VersionCheck from 'react-native-version-check';
import ModalCustom from '../components/ModalCustom';
import { logAsyncStorage } from '../data/AssyncOpperations';
import Button from '../components/Button';



export default function HomeScreen() {

  const [updateUrl, setUpdateUrl] = useState('');
  const [isUpdateModalVisible, setUpdateModalVisible] = useState(false);

  useEffect(() => {
  const checkForUpdate = async () => {
    try {
      const latestVersion = await VersionCheck.getLatestVersion({
        provider: 'playStore'
      });
      const currentVersion = await VersionCheck.getCurrentVersion();

      const { isNeeded } = await VersionCheck.needUpdate({
        currentVersion,
        latestVersion
      });

      if (isNeeded) {
        const url = await VersionCheck.getStoreUrl();
        setUpdateUrl(url);
        setUpdateModalVisible(true);
      }
    } catch (error) {
      console.error('Erreur vérification de mise à jour:', error);
    }
  };

  checkForUpdate();
}, []);

  return (
    <View>
      <Text> Home Screen </Text>
      <ModalCustom
        visible={isUpdateModalVisible}
        onClose={() => setUpdateModalVisible(false)}
        text="Une nouvelle mise à jour est disponible."
        image={require('../../assets/images/logo.png')}
        onConfirm={() => Linking.openURL(updateUrl)}
        confirmText="Mettre à jour"
        cancelText="Plus tard"
        showCancelButton={true}
      />
      {/* <Button title="Tester AsyncStorage" onPress={logAsyncStorage} /> */}
    </View>
  )
}
