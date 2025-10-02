import { View, TextInput, StyleSheet, Text } from "react-native";
import { AppFonts } from "../fonts";
import { Ionicons } from '@expo/vector-icons';
import { useState } from "react";

export interface AppInputProps {
    value?:string
    onChangeText?: (value: string) => void
    onBlur?: () => void
    label?: string,
    icon?:  keyof typeof Ionicons.glyphMap
    colorIcon?: string,
    password?: boolean,
    placeholder?: string
    error?: string
}
// ----------------------------------------------------------------
export default function AppInput({value, onChangeText, label, icon, colorIcon = 'white', password = false, placeholder = '', error, onBlur}: AppInputProps) {

    const [ showPassword, setShowPassword ] = useState(!password)
    const [ touched, setTouched ] = useState(false);
    // ---------------------------------------
    return (
        <View style={{marginVertical: 5}}>
            {/* LABEL */}
            {label && <Text style={styles.label}>{label}</Text>}
            {/* INPUT */}
            <View style={styles.container}>
                {icon && <Ionicons name={icon} color={colorIcon} size={20} />}
                <TextInput value={value} placeholder={placeholder} onChangeText={onChangeText} style={{flex:1}} secureTextEntry={!showPassword} onBlur={()=> setTouched(true)} />
                {password && <Ionicons name={showPassword ? 'eye-off' : 'eye'} onPress={() => setShowPassword(!showPassword)} color={colorIcon} size={20} />}
            </View>
            {touched && error && <Text style={styles.error}>{error}</Text>}
            {/* ERROR */}
        </View>
    )
}
// ----------------------------------------------------------------
const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e0e0e0',
        borderRadius: 5,
        padding: 5,
        marginTop: 2,
        flexDirection: 'row',
        alignItems: 'center'
    },

    label: {
        fontFamily: AppFonts.bold,
        fontSize: 10
    },

    error: {
        color: 'tomato',
        textAlign: 'right',
        fontFamily: AppFonts.regular,
        fontSize: 12
    }
});
