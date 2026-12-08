import React from 'react';
import { View, Text, StyleSheet} from 'react-native';

interface AuthHeaderProps {
    title : string;
    subtitle : string;
}

export default function AuthHeader({title, subtitle} : AuthHeaderProps) {
    return (
        <View style={style.container}>
            <Text style={style.logo}>NVQ Course Finder</Text>
            <Text style={style.title}>{title}</Text>
            <Text style={style.subtitle}>{subtitle}</Text>
        </View>
    );
}

const style = StyleSheet.create({
   container : {
        marginBottom : 32,
   },

   logo : {
    fontSize : 16,
    fontWeight : 'bold',
    color : '#176B4A',
    marginBottom : 30
   },

   title : {
    fontSize : 28,
    fontWeight : 'bold',
    color : '#172B24',
    marginBottom : 8
   },

   subtitle : {
    fontSize : 14,
    color : '#777777',
    lineHeight : 22,
   },
});