import React from 'react';
import { View, SafeAreaView, Text, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SocialButton from '../../components/SocialButton/SocialButton';
import Avatar from '../../components/Avatar/Avatar';
import { CONTACTS } from "../../config/contact";
import styles from '../Home/HomeScreenStyle';

export default function HomeScreen() {
    return (
    <SafeAreaView style={styles.homeContainer}>
        <Avatar />
        <Text style={styles.name}>{CONTACTS.name}</Text>

        <View style={styles.socialArea}>
            <SocialButton label="LinkedIn" url={CONTACTS.linkedin} iconName="linkedin" />
            <SocialButton label="GitHub" url={CONTACTS.github} iconName="github" />
            <SocialButton label="Email" url={CONTACTS.email} iconName="email" />
        </View>
        <StatusBar style="auto" />
    </SafeAreaView>
    )
}