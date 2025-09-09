import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/Home/HomeScreen';
import SkillScreen from '../screens/Skill/SkillScreen';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import tabBarOptions from '../styles/NavigationStyle'

export type RootTabParamList = {
    Home: undefined,
    Skill: undefined
};

const { Navigator, Screen } = createBottomTabNavigator<RootTabParamList>();

export function Routes() {
    return (
        <NavigationContainer>
        <Navigator
            initialRouteName="Home"
            screenOptions={tabBarOptions}
        >
            <Screen 
                name='Home'
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons 
                        name='home'
                        color={color}
                        size={size}
                        />
                    )
                }}
            />
            <Screen 
                name='Skill'
                component={SkillScreen}
                options={{
                    title: 'Skills',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons 
                        name='account-star'
                        color={color}
                        size={size}
                        />
                    )
                }}
            />
        </Navigator>
        </NavigationContainer>
    )

};