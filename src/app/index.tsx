import { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { ENV } from './../config/env';
import { useFonts, Spartan_400Regular, Spartan_700Bold } from '@expo-google-fonts/spartan';
import { useRouter } from 'expo-router';

export default function LoadingScreen () {

    
  const [fontsLoaded] = useFonts({ Spartan_400Regular, Spartan_700Bold });
  const router = useRouter();

  useEffect(() => {
    (async () => {    

    if (fontsLoaded) return router.replace('/welcome');

    })()
  }, [fontsLoaded])


    return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
        <Text>AppCancer</Text>
        <Text>Centro de Inovação Tecnológica</Text>
        <Text>@carloswgama</Text>
        <Text>Versão: {ENV.VERSION}</Text>
    </View>
    );
}