import { Pressable, StyleSheet, Text, View } from "react-native";
import { AppFonts } from "../fonts";
import { AppColors } from "../colors";
import { Ionicons } from "@expo/vector-icons";

export interface AppButtonProps {
    title: string,
    onPress: () => void
    disabled?: boolean
    backgroundColor?: string
    textColor?: string
    iconColor?: string
    icon?:  keyof typeof Ionicons.glyphMap
    fontSize?: number
    borderType?: 'soft'|'rounded'|'square'
}
// -------------------------------------------------------
export default function AppButton({title, onPress, disabled, backgroundColor = AppColors.primary, textColor = 'white', icon, iconColor = 'white', borderType = 'soft', fontSize = 14}: AppButtonProps) {

    const borderRadiusPixel = () => {
        switch(borderType) {
            case 'soft':
                return 10;
            case 'rounded':
                return 20;
            case 'square':
                return 0;
        }
    }
    // -----------------------------------
    return (
        <Pressable style={({pressed}) => [styles.container, {opacity: (pressed || disabled ? 0.5 : 1), backgroundColor, borderRadius: borderRadiusPixel()}]} onPress={onPress} disabled={disabled}>
            {icon && <Ionicons name={icon} color={iconColor} size={20} />}
            <Text style={[styles.title, {color: textColor, fontSize}]}>{title}</Text>
        </Pressable>
    )
}
// --------------------------------------------------------
const styles = StyleSheet.create({
    container: {
        padding: 10,
        flex: 1,
        margin: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },

    title: {
        fontFamily: AppFonts.regular
    }
});
