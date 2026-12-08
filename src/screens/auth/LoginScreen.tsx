import React, {useState} from 'react';
import {View, Text, StyleSheet, Alert, Pressable, KeyboardAvoidingView, ScrollView, Platform, } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import AuthInput from '../../components/AuthInput';
import AuthButton from '../../components/AuthButton';
import AuthHeader from '../../components/AuthHeader';

import useAuth from '../../hooks/useAuth';
import { AuthStackParamList } from '../../navigation/AppNavigator';
import { getErrorMessage } from '../../utils/errors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>

export default function LoginScreen ({navigation} : Props) {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const [errors, setErrors] = useState({
       email : '',
       password : '' 
    });

    const handleLogin = async () => {
        const newErrors = {
            email : '',
            password : '',
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            newErrors.email = 'Enter a valid email address';
        }

        if(!password.trim()){
            newErrors.password = 'Password is Required';
        }

        setErrors(newErrors);

        if (newErrors.email || newErrors.password) {
            return;
        }

        try {
            setLoading(true);
            await login(email.trim(), password);
        } catch (error) {
            Alert.alert('Login Failed', getErrorMessage(error, 'Unable to login. Please check your credentials.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView style={style.container} behavior={Platform.OS == 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={style.content} keyboardShouldPersistTaps='handled'>
            <AuthHeader title='Welcome Back!' subtitle='Login to continue finding your ideal NVQ course' />
            <AuthInput label='Email Address' placeholder='Enter Your Email Address' keyboardType='email-address' value={email} onChangeText={setEmail} error={errors.email} />
            <AuthInput label='Password' placeholder='Enter your Password' value={password} onChangeText={setPassword} secureTextEntry error={errors.password} />
            <AuthButton title='Login' onPress={handleLogin} loading={loading} />

            <View style={style.footer}>
                <Text style={style.footerText}>Don't have an account ? </Text>
                <Pressable onPress={()=> navigation.navigate('SignUp')} >
                    <Text style={style.link}>Sign Up</Text>
                </Pressable>
            </View>

        </ScrollView>  
        </KeyboardAvoidingView>
    )
}

const style = StyleSheet.create({
    container : {
        flex : 1,
        backgroundColor : '#F5F7F6',
    },

    content : {
        flexGrow : 1,
        justifyContent : 'center',
        padding : 24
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