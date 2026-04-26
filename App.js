import React from 'react';
import RegisterScreen from './RegisterMarket';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './LoginMarket';
import RecoverScreen from './RecoverMarket';
import ListaScreen from './ListaProdutos'; 

const Stack = createStackNavigator();

export default function App() {
    return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Cadastro' }} />
        <Stack.Screen name="Recover" component={RecoverScreen} options={{ title: 'Recuperar Senha' }} />
        <Stack.Screen name="ListaProdutos" component={ListaScreen} options={{ title: 'Minha Lista' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );

}
