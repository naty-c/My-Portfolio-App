import React from 'react';
import { View, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import styles from './SkillStarStyle';
import theme from '../../styles/ThemeStyle';

type Props = {
    skill: string,
    rating: number,
    max?: number
};

export default function SkillStar({ skill, rating, max = 5}: Props) {
    const stars = Array.from({ length: max }, (_, index) => (
        <MaterialCommunityIcons 
        key={index}
        name={index < rating ? 'star' : 'star-outline'}
        size={20}
        color={theme.colors.secondary}
        style={{ marginRight: 4 }}
        />
    ));

    return (
        <View style={styles.starContainer}>
            <Text style={styles.skill}>{skill}</Text>
            <View style={styles.stars}>{stars}</View>
        </View>
    )
}