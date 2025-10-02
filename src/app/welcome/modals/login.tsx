import { KeyboardAvoidingView, StyleSheet, Text, View } from "react-native";
import { AppFonts } from "../../../theme";
import { AppButton, AppInput } from "../../../theme/components";
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useUserService } from "../../../services/user.service";
import { useState } from "react";
import { User } from "../../../types/user.type";

export function LoginModal() {

    const userSrv = useUserService();
    const [ error, setError ] = useState<string|null>(null);
    // ---------------------------------------------
    const onSubmit = async ({email, password}: any) => {
        setError(null);
        const { success } = await userSrv.login(email, password);
        if (success) {
            
        } else {
            setError('Login ou senha incorreta!');
        }
    } 
    // ---------------------------------------------
    return (
        <KeyboardAvoidingView style={styles.container}>
            <Text style={styles.title}>LOGAR CONTA</Text>
            <View style={styles.hr}/>
            <Formik
                initialValues={{email: '', password: ''}}
                validationSchema={Yup.object({
                    email: Yup.string().required("O campo email é obrigatório.").email("Formato de email inválido"),
                    password: Yup.string().required("O campo senha é obrigatório.").min(6, "A senha precisa ter 6 digitos")
                })}
                onSubmit={onSubmit}
            >
                {({handleChange, handleSubmit, errors, isSubmitting, isValid}) => (
                    <>
                        <AppInput label="Login" icon="mail" placeholder="Informe seu email" onChangeText={handleChange('email')} error={errors.email}/>
                        <AppInput label="Senha" icon="lock-closed"  placeholder="Informe sua senha" onChangeText={handleChange('password')} password error={errors.password}/>

                        {error && <Text style={styles.error}>{error}</Text>}
                        <AppButton title="LOGAR" onPress={() => handleSubmit()} icon="log-in-outline" disabled={isSubmitting || !isValid}/>
                    </>
                )}
            </Formik>
        </KeyboardAvoidingView>
    )
}
// --------------------------------------------------------------------------------------------
export function RegisterModal() {

    const userSrv = useUserService();
    const [ error, setError ] = useState<string|null>(null);
    // ---------------------------------------------
    const onSubmit = async (user: User) => {
        setError(null);
        const { success } = await userSrv.register(user);
        if (success) {
            
        } else {
            setError('Login ou senha incorreta!');
        }
    } 
    // ---------------------------------------------
    return (
        <View style={styles.container}>
            <Text style={styles.title}>CADASTRAR PROFISSIONAL</Text>
            <View style={styles.hr}/>
            <Formik
                initialValues={{nome: '', email: '', password: '', nivel: 1}}
                validationSchema={Yup.object({
                    nome: Yup.string().required("O campo nome é obrigatório."),
                    email: Yup.string().required("O campo email é obrigatório.").email("Formato de email inválido"),
                    password: Yup.string().required("O campo senha é obrigatório.").min(6, "A senha precisa ter 6 digitos")
                })}
                onSubmit={onSubmit}
            >
                {({handleChange, handleSubmit, errors, isSubmitting, isValid}) => (
                    <KeyboardAvoidingView behavior="height">
                        <AppInput label="Nome" icon="person" placeholder="Informe seu nome" onChangeText={handleChange('nome')} error={errors.nome}/>
                        <AppInput label="Login" icon="mail" placeholder="Informe seu email" onChangeText={handleChange('email')} error={errors.email}/>
                        <AppInput label="Senha" icon="lock-closed"  placeholder="Informe sua senha" onChangeText={handleChange('password')} password error={errors.password}/>

                        {error && <Text style={styles.error}>{error}</Text>}
                        <AppButton title="LOGAR" onPress={() => handleSubmit()} icon="log-in-outline" disabled={isSubmitting || !isValid}/>
                    </KeyboardAvoidingView>
                )}
            </Formik>
        </View>
    )
}
// --------------------------------------------------------------------------------------------
const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    title: {
        fontFamily: AppFonts.bold,
        fontSize: 20
    },

    hr: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        marginBottom: 20,
    },

    error: {
        color: 'tomato',
        textAlign: 'center',
        fontFamily: AppFonts.regular,
        fontSize: 12
    }
});