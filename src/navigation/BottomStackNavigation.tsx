import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BerandaScreen from '../pages/Beranda';
import ProfileScreen from '../pages/Client/Profile';
import TaskScreen from '../pages/Task';
import Ionicons from '@expo/vector-icons/Ionicons';
import colors from '../styles/colors';

const renderBottomTabNavigation = ({ route }: any) => ({
    tabBarIcon: ({ focused, color, size }: any) => {
        let iconName: any;
        console.log(route.name)
        switch (route.name) {
            case 'Home':
                iconName = "home-sharp"
                break
            case "Task":
                iconName = "code-working"
                break
            case "Profile":
                iconName = "football"
                break
            default:
                iconName = "home-sharp"
        }
        return <Ionicons name={iconName} size={18} color={focused ? colors.blueMaroon : colors.gray} />;
    },
})


const HomeTabs = () => {
    const Tab = createBottomTabNavigator();

    return (
        <Tab.Navigator screenOptions={renderBottomTabNavigation} >
            <Tab.Screen name="Home" component={BerandaScreen} options={{ headerShown: false, }} />
            <Tab.Screen name="Task" component={TaskScreen} options={{ headerShown: false, }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false, }} />
        </Tab.Navigator>
    );
}

export default HomeTabs