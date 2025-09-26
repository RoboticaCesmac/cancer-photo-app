import * as React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { AppColors, AppFonts } from '../../theme';

export default function LoadingScreen () {
    return (
    <View style={styles.container}>
        <Image source={require('../../assets/logos/logo-white.png')} style={{width:200, height:270}} />
        <Text style={styles.title}>SNAP ORAL CANCER</Text>

        <Text style={styles.description}>{`Bem vindo ao Snap Oral Cancer 
        Este é um projeto desenvolvido em parceria do CESMAC com ...
        
        Logue no sistema para ter acesso completo`}</Text>

        <View style={{flexDirection:'row'}}>
            <View>
                <Text>LOGAR</Text>
            </View>

            <View>
                <Text>CADASTRAR</Text>
            </View>
        </View>


    </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: AppColors.primary
    },

    title: {
        fontFamily: AppFonts.bold,
        color: 'white',
        fontSize: 30,
        marginTop: 10
    },

    description: {
        fontFamily: AppFonts.regular,
        color: 'white',
        textAlign: 'center',
        fontSize: 14,
        marginTop: 20, 
        marginBottom: 30
    }

});