import React from "react";
import {TouchableOpacity, Text, StyleSheet, ActivityIndicator, } from 'react-native';

interface AuthButtonProps {
    title : string;
    onPress: ()=> void;
    loading? : boolean;
    disable? : boolean;
}

export default function AuthButton({title, onPress, loading = false, disable = false} : AuthButtonProps) {
    return (
        <TouchableOpacity style={[style.button, (disable || loading) && style.disabled, ]} onPress={onPress} disabled={disable || loading} activeOpacity={0.8} >
        {loading ? (<ActivityIndicator color="#FFFFFF" /> ) : (
            <Text style={style.buttonText}>{title}</Text>
        )}
        </TouchableOpacity>
    );
}

const style = StyleSheet.create({
    button : {
        height : 54,
        backgroundColor : '#176B4A',
        borderRadius : 10,
        justifyContent : 'center',
        alignItems : 'center',
        marginTop : 10
    },

    disabled : {
        opacity : 0.6,
    },

    buttonText : {
        color : '#FFFFFF',
        fontSize : 16,
        fontWeight : 'bold',
    },

});