import { StyleSheet } from 'react-native';
import theme from '../../styles/ThemeStyle';

const styles = StyleSheet.create({
    starContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8
    },
    skill: {
        fontSize: theme.fontSizes.medium,
        fontWeight: theme.fontWeights.medium,
        width: 100,
        color: theme.colors.primary
    },
    stars: {
        flexDirection: 'row',
        marginLeft: 8
    }
});

export default styles;