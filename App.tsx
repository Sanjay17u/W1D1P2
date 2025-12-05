import React from 'react'
import { View, Text } from 'react-native'
import Greeting from './src/components/Greeting.js'
import { StyleSheet } from 'react-native'

function App() {

  return (
    <>
      <View style={styles.mainContainer}>
        <Greeting username='Sanjay' email='sanjay@gmail.com' PhoneNo='0123456789' />
        <Greeting username='Krishna' email='k@gmail.com' PhoneNo='5678954321' />
        <Greeting username='Rama' email='r@gmail.com' PhoneNo='7834560123' />
      </View>
    </>
  )
}


export default App


const styles = StyleSheet.create({
  mainContainer: {
    display: 'flex',
    flex: 1,
    backgroundColor: 'black'
  },
  
})