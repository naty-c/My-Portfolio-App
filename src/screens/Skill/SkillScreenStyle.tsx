import { StyleSheet } from 'react-native';
import theme from '../../styles/ThemeStyle';

const styles = StyleSheet.create({
    SkillContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: theme.colors.background
    },
    avatar: {
        alignItems: 'center',
        marginBottom: 5
    },
    skillName: {
        fontSize: theme.fontSizes.title,
        fontWeight: theme.fontWeights.bold,
        textAlign: 'center',
        marginBottom: 10,
        color: theme.colors.primary,
    },
    contactButton: {
        elevation: 2,
        padding: 16,
        marginVertical: 20,
        borderRadius: 8,
        backgroundColor: theme.colors.accent
    },
    contactText: {
        fontSize: theme.fontSizes.medium,
        fontWeight: theme.fontWeights.bold,
        letterSpacing: 1,
        textAlign: 'center',
        color: theme.colors.secondary
    }
});

export default styles;

