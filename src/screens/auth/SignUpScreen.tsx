import React, {useState} from "react";
import {View, Text, StyleSheet, Alert, Pressable, KeyboardAvoidingView, ScrollView, Platform, } from 'react-native';
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import AuthInput from "../../components/AuthInput";
import AuthButton from "../../components/AuthButton";
import AuthHeader from "../../components/AuthHeader";

import { AuthStackParamList } from "../../navigation/AppNavigator";
import useAuth from "../../hooks/useAuth";
import { getErrorMessage } from "../../utils/errors";

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation } : Props) {
    const { register } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [loading , setLoading] = useState(false);

    const handleSignup = async () => {
        if (name.trim().length < 2 ) {
            Alert.alert('Validation Error', 'Enter your full name');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
             Alert.alert('Validation Error', 'Enter a valid email');
            return;
        }

        if (password.length < 8){
            Alert.alert('Validation Error', 'Password must contain at least 8 characters');
            return;
        }

        if (password !== confirmPassword){
            Alert.alert('Validation Error', 'Passwords do not match');
            return;
        }

        try {
            setLoading(true);
            await register(name.trim(), email.trim(), password);
        } catch (error : any) {
            Alert.alert('Registration Failed', getErrorMessage(error, 'Unable to create your account'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView style={style.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView contentContainerStyle={style.content} keyboardShouldPersistTaps="handled">
                <AuthHeader title="Create Account" subtitle="Join NVQ Course Finder and Discover Your Future" />
                <AuthInput label="Full Name" placeholder="Enter your full name" value={name} onChangeText={setName} autoCapitalize="words" />
                <AuthInput label="Email Address" placeholder="Enter your email" keyboardType="email-address" value={email} onChangeText={setEmail} />
                <AuthInput label="Password" placeholder="Enter your password" value={password} onChangeText={setPassword} secureTextEntry />
                <AuthInput label="Confirm Password" placeholder="Confirm your password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />

                <AuthButton title="Create Account" onPress={handleSignup} loading={loading} />

                <View style={style.footer}>
                    <Text style={style.footerText}>
                        Already have an account ? 
                    </Text>

                    <Pressable onPress={ ()=> navigation.navigate('Login') }>
                        <Text style={style.link}>Login</Text>
                    </Pressable>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    );

}

const style = StyleSheet.create({
    container : {
        flex : 1,
        backgroundColor : '#F5F7F6',
    },

    content : {
        flexGrow : 1,
        justifyContent : 'center',
        padding : 24,
    },

    footer : {
        flexDirection : 'row',
        justifyContent : 'center',
        marginTop : 25,
    },

    footerText : {
        color : '#777',
        fontSize : 14,
    },

    link : {
        color : '#176B4A',
        fontWeight : 'bold',
        fontSize : 14,
    },
});

