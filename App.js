import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

// Importando as telas
import Exercicios from './src/screens/Exercicios';
import Dieta from './src/screens/Dieta';
import Perfil from './src/screens/Perfil';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#cc0000" />
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#cc0000', // Cor do WellHub (Vermelho)
          tabBarInactiveTintColor: '#999',
          tabBarLabelPosition: 'below-icon',
          tabBarStyle: {
            paddingBottom: 5,
            paddingTop: 5,
            height: 60,
            backgroundColor: '#ffffff',
            borderTopWidth: 1,
            borderTopColor: '#f0f0f0',
          },
          headerStyle: {
            backgroundColor: '#cc0000',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Tab.Screen 
          name="Exercícios" 
          component={Exercicios} 
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="fitness-center" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Dieta" 
          component={Dieta} 
          options={{
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="restaurant-menu" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Perfil" 
          component={Perfil} 
          options={{
            headerShown: false, // Oculta o cabeçalho padrão para usar o customizado na tela
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons name="person" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
