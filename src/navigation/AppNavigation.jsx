import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'react-native';
import FloatingTabBar from '../components/FloatingTabBar';
import { useApp } from '../context/AppContext';
import LoginScreen from '../pages/auth/LoginScreen';
import ClaimsListScreen from '../pages/claims/ClaimsListScreen';
import HomeScreen from '../pages/home/HomeScreen';
import PolicyDetailScreen from '../pages/policies/PolicyDetailScreen';
import PolicyListScreen from '../pages/policies/PolicyListScreen';
import ProfileScreen from '../pages/profile/ProfileScreen';
import { colors } from '../theme/colors';

const Auth = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const Policies = createNativeStackNavigator();

function PolicyStack() {
  return (
    <Policies.Navigator screenOptions={{ headerShown: false }}>
      <Policies.Screen name="PolicyList" component={PolicyListScreen} />
      <Policies.Screen name="PolicyDetail" component={PolicyDetailScreen} />
    </Policies.Navigator>
  );
}

function AppTabs() {
  return (
    <Tabs.Navigator
      screenOptions={{ headerShown: false }}
      // Navigation calls this as a function, so it must return an element.
      // Passing FloatingTabBar itself runs its hooks outside a component.
      tabBar={props => <FloatingTabBar {...props} />}
    >
      <Tabs.Screen name="Home" component={HomeScreen} />
      <Tabs.Screen name="Policies" component={PolicyStack} />
      <Tabs.Screen name="Claims" component={ClaimsListScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}

export default function AppNavigation() {
  const { user } = useApp();

  return (
    <NavigationContainer key={user ? 'app' : 'auth'}>
      <StatusBar barStyle="light-content" backgroundColor={colors.header} />
      {user ? (
        <AppTabs />
      ) : (
        <Auth.Navigator screenOptions={{ headerShown: false }}>
          <Auth.Screen name="Login" component={LoginScreen} />
        </Auth.Navigator>
      )}
    </NavigationContainer>
  );
}
