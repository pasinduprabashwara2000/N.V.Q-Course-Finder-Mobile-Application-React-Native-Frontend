import React , { useState } from "react";
import {TextInputProps, View, Text, StyleSheet, TextInput, Pressable} from 'react-native';

interface AuthInputProps extends Omit<TextInputProps, 'secureTextEntry'> {
    label : string;
    error? : string;
    secureTextEntry ? : boolean
}

export default function AuthInput({label, error, secureTextEntry = false, ...props} : AuthInputProps) {
    const [showPassword, setShowPassword] = useState(false);
    
    return (
        <View style={style.container}>
            <Text style={style.label}>{label}</Text>
            <View style={[style.inputContainer, error ? style.inputError : null]}>
                <TextInput style={style.input} placeholderTextColor="#999999" secureTextEntry= {secureTextEntry && !showPassword} autoCapitalize="none" {...props} />
                {secureTextEntry && (<Pressable onPress={()=> setShowPassword(!showPassword)}>
                <Text style={style.toggleText}>{showPassword ? 'Hide' : 'Show'}</Text>
                </Pressable>
                )}
            </View>

            {error ? (<Text style={style.errorText}>{error}</Text>) : null} 
        </View>
    );
}

const style = StyleSheet.create({
    container : {
       marginBottom : 18, 
    },

    label : {
        fontSize : 14,
        fontWeight : '600',
        color : '#333333',
        marginBottom : 8,
    },

    inputContainer : {
        flexDirection : 'row',
        alignItems : 'center',
        borderWidth : 1,
        borderColor : '#DDDDDD',
        borderRadius : 10,
        paddingHorizontal : 14,
        backgroundColor : '#FFFFFF'
    },

    input : {
        flex : 1,
        height : 52,
        fontSize : 15,
        color : '#222222',
    },

    inputError : {
        borderColor : '#E53935',
    },

    toggleText : {
        color : '#176B4A',
        fontWeight : '600',
        padding : 8,
    },

    errorText : {
        color : '#E53935',
        fontSize : 12,
        marginTop : 5
    },
});