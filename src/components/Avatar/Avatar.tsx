import React from 'react';
import { Image } from 'react-native';
import styles from './AvatarStyle'

export default function Avatar() {
    return (
        <Image style={styles.avatar}
            source={require('../../assets/profile-picture.png')}
            resizeMode='cover'
        />
    );
}