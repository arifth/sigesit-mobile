import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BerandaScreen from '../pages/Beranda';


const HomeTabs = () => {
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={BerandaScreen} />

        </Tab.Navigator>
    );
}

export default HomeTabs