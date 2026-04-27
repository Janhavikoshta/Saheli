import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import SafetyScreen from './screens/SafetyScreen';
import SakhiScreen from './screens/SakhiScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { borderTopWidth: 0.5, borderTopColor: '#eee', paddingBottom: 8, paddingTop: 6, height: 60 },
          tabBarActiveTintColor: '#D4537E',
          tabBarInactiveTintColor: '#aaa',
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>🌸</Text>, tabBarLabel: 'Home' }}
        />
        <Tab.Screen
          name="Safety"
          component={SafetyScreen}
          options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>🛡</Text>, tabBarLabel: 'Safety' }}
        />
        <Tab.Screen
          name="Sakhi"
          component={SakhiScreen}
          options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>💬</Text>, tabBarLabel: 'Sakhi' }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{ tabBarIcon: ({ color }) => <Text style={{ fontSize: 20 }}>👤</Text>, tabBarLabel: 'Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}