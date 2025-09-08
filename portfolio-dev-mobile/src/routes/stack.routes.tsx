import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../Screens/Home';
import SkillsScreen from '../Screens/Skills';

const { Screen, Navigator } = createStackNavigator();

const StackRoutes = () => {
    return (
        <Navigator
            screenOptions={{
                headerShown: false,
                gestureEnabled: true,
                gestureDirection: 'horizontal',
                // Transição padrão slide da direita
                cardStyleInterpolator: ({ current, layouts }) => ({
                    cardStyle: {
                        transform: [
                            {
                                translateX: current.progress.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [layouts.screen.width, 0],
                                }),
                            },
                        ],
                    },
                }),
            }}
        >
            <Screen name='home' component={HomeScreen} />
            <Screen name='skills' component={SkillsScreen} />
        </Navigator>
    );
};

export default StackRoutes;