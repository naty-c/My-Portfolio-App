import { StyleSheet } from 'react-native';
import theme from '../../styles/ThemeStyle';

const styles = StyleSheet.create({
    socialButton: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        elevation: 2,
        padding: 18,
        marginVertical: 8,
        borderRadius: 8,
        backgroundColor: theme.colors.accent,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    socialArea: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    iconContainer: {
        flex: 1,
        alignItems: 'flex-end'
    },
    icon: {
        marginRight: 10,
        color: theme.colors.secondary
    },
    textContainer: {
        flex: 1,
        alignItems: 'flex-start',
        marginRight: 20
    },
    socialButtonText: {
        fontSize: theme.fontSizes.medium,
        fontWeight: theme.fontWeights.medium,
        letterSpacing: 1,
        color: theme.colors.secondary
    }
});

export default styles;