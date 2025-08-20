// app/index.tsx
import { Poppins_300Light, Poppins_700Bold_Italic, useFonts } from '@expo-google-fonts/poppins';
import { Button } from '@react-navigation/elements';
import { SplashScreen } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

SplashScreen.preventAutoHideAsync();

const Home = () => {
  const[loaded, error] = useFonts({
    Poppins_700Bold_Italic,Poppins_300Light

  })

  useEffect(()=> {
    if(loaded){
      SplashScreen.hideAsync();
    }
  },[loaded])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Welcome to Home Page</Text>

       
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  title: {
    color: 'orange',
    fontFamily: 'Poppins_700Bold_Italic',
  },
});
