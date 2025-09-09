import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SkillStar from '../../components/SkillStar/SkillStar';
import Avatar from '../../components/Avatar/Avatar';
import styles from '../Skill/SkillScreenStyle';

const skills = [
    { skill: 'HTML', rating: 5 },
    { skill: 'CSS', rating: 4 },
    { skill: 'React', rating: 4 },
    { skill: 'React Native', rating: 2 },
    { skill: 'JavaScript', rating: 4 },
    { skill: 'TypeScript', rating: 3 },
    { skill: 'Node.js', rating: 4 },
]

export default function SkillScreen() {
    return (
        <SafeAreaView style={styles.SkillContainer}>
            <ScrollView>
                <View style={styles.avatar}>
                    <Avatar />
                </View>
                <Text style={styles.skillName}>My Skills</Text>

                {skills.map(s => (
                    <SkillStar 
                    key={s.skill} 
                    skill={s.skill}
                    rating={s.rating}
                    />
                ))}

                <TouchableOpacity 
                    style={styles.contactButton} 
                    onPress={() => Linking.openURL('mailto:nmfcagnani@gmail.com')}
                    >
                    <Text style={styles.contactText}>Say Hello</Text>
                </TouchableOpacity>
            </ScrollView>
            <StatusBar style="auto" />
        </SafeAreaView>
    );
}