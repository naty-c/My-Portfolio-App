import { StyleSheet } from 'react-native';
import theme from '../../styles/ThemeStyle';

const styles = StyleSheet.create({
    homeContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        backgroundColor: theme.colors.background
    },
    name: {
        fontSize: theme.fontSizes.title,
        fontWeight: theme.fontWeights.bold,
        marginBottom: 12,
        color: theme.colors.primary
    },
    socialArea: {
        width: '80%',
        paddingHorizontal: 10,
        marginTop: 10
    }
});

export default styles;