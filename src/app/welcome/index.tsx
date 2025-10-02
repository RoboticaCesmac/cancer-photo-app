import { useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, Pressable, Button } from 'react-native';
import { AppColors, AppFonts } from '../../theme';
import Svg, { Path } from 'react-native-svg';
import { Modalize } from 'react-native-modalize';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LoginModal, RegisterModal } from './modals/login';
import { AppButton } from '../../theme/components';

export default function LoadingScreen () {

    const modal = useRef<Modalize>(null);
    const [ typeModal, setTypeModal ] = useState<'login' | 'register'>('login');
    // ------
    const openModal = async(type:'login' | 'register') => {
        setTypeModal(type);
        modal.current?.open();
    }
    // ------
    

    // ----------------------------------------
    return (
    <GestureHandlerRootView  style={styles.container}>
        {/* HEADER */}
        <View style={{paddingTop: 30, height: 250, width: '100%', backgroundColor: AppColors.primary, alignItems:'center'}}>
            <Image source={require('../../assets/logos/logo-white.png')} style={{width:100, height:135}} />
            <Text style={styles.title}>SNAP ORAL CANCER {'\n'} V2</Text>
        </View>
        <Svg  viewBox="0 0 1440 320" width={"100%"} height={100} style={{marginTop: -10}}>
            <Path fill="#ec3238" fill-opacity="1" d="M0,128L40,138.7C80,149,160,171,240,186.7C320,203,400,213,480,224C560,235,640,245,720,234.7C800,224,880,192,960,170.7C1040,149,1120,139,1200,149.3C1280,160,1360,192,1400,208L1440,224L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"></Path>
        </Svg>

        {/* MAIN */}
        <Text style={styles.welcome}>BEM VINDO AO SNAP ORAL CANCER V2</Text>
        <Text style={styles.description}>{`Este é um projeto desenvolvido em parceria do CESMAC com ...

        Equipe de desenvolvimento:
        - José Marcos dos Santos Oliveira
        - Sonia Maria Soares Ferreira  (Coordenadora)
        - Carlos Alberto Correia Lessa Filho
        - Catarina Rodrigues Rosa de Oliveira
        - Ingrid Ferreira Leite
        - Ivisson Alexandre Pereira da Silva
        - Anne Caroline dos Santos Barbosa
        
        Logue no sistema para ter acesso completo`}</Text>

        {/* FOOTER */}
       
        {/* BOTÕES */}
        <View style={{flexDirection:'row', marginBottom: 90, justifyContent:'space-around'}}>
            <AppButton title="LOGAR" onPress={() => openModal('login')}  />
            <AppButton title="CADASTRAR" onPress={() => openModal('register')}  />
        </View>
        {/* MODAL */}

        <Modalize
            ref={modal}
            modalTopOffset={230}
        >
            <Button onPress={() => modal.current?.close()} title="Fechar" color={AppColors.primary} />

            { typeModal === 'login' && <LoginModal/>}
            { typeModal === 'register' && <RegisterModal/>}
        </Modalize>
       

    </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    title: {
        fontFamily: AppFonts.bold,
        color: 'white',
        fontSize: 30,
        marginTop: 10,
        textAlign: 'center'
    },
    welcome: {
        fontFamily: AppFonts.bold, 
        textAlign: 'left', 
        marginLeft: 30, 
        marginBottom: 10
    },
    description: {
        fontFamily: AppFonts.regular,
        color: '#2F4F4F',
        textAlign: 'center',
        fontSize: 14,
        marginBottom: 30,
        flex: 1
    },
    btnContainer: {
        padding: 10, 
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
        borderRadius: 10
    }
});