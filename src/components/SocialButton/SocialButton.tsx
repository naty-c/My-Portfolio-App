import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import styles from './SocialButtonStyle';

type iconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

type Props = {
    label: string,
    url?: string,
    onPress?: () => void,
    iconName?: iconName
};

export default function SocialButton({ label, url, onPress, iconName } : Props) {
    const handleSocialButtons = () => {
        if (onPress) {
            onPress();
            return;
        }

        if (url) {
            Linking.openURL(url);
        }    
    };

    return (
        <TouchableOpacity 
            style={styles.socialButton} 
            onPress={handleSocialButtons} 
            activeOpacity={0.7}>
            <View style={styles.socialArea}>
                <View style={styles.iconContainer}>
                    {iconName && 
                        (<MaterialCommunityIcons 
                            name={iconName as any} 
                            size={20} 
                            style={styles.icon} 
                        />)}
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.socialButtonText}>{label}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}