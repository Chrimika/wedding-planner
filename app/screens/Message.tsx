import { ImageBackground } from 'expo-image'
import React, { Component } from 'react'
import { Text, View } from 'react-native'

export default class MessageScreen extends Component {
  render() {
    return (
      <ImageBackground source={require('../../assets/images/MenuBg.png')} style={{ flex: 1 }}>
        <Text> Message Screen </Text>
      </ImageBackground>
    )
  }
}
