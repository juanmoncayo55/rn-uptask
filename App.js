import React from 'react';

import {
  Text,
  View,
} from 'react-native';
import {NativeBaseProvider} from 'native-base'

// React Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./views/Login";
import CrearCuenta from "./views/CrearCuenta";
import Proyectos from "./views/Proyectos";
import NuevoProyecto from "./views/NuevoProyecto";
import Proyecto from "./views/Proyecto";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <>
      <NativeBaseProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName="Login"
          >
            <Stack.Screen
              name="Login"
              component={Login}
              options={{
                title: "Iniciar Sesión",
                headerShown: false
              }}
            />
            <Stack.Screen
              name="CrearCuenta"
              component={CrearCuenta}
              options={{
                title: "Crear Cuenta",
                headerStyle: {
                  backgroundColor: '#28303B'
                },
                headerTintColor: "#FFF",
                headerTitleAlign: "center",
                headerTitleStyle:{
                  fontWeight: "bold"
                }
              }}
            />
            <Stack.Screen
              name="Proyectos"
              component={Proyectos}
              options={{
                title: "Proyectos",
                headerStyle: {
                  backgroundColor: '#28303B'
                },
                headerTintColor: "#FFF",
                headerTitleAlign: "center",
                headerTitleStyle:{
                  fontWeight: "bold"
                }
              }}
            />
            <Stack.Screen
              name="NuevoProyecto"
              component={NuevoProyecto}
              options={{
                title: "Nuevo Proyecto",
                headerStyle: {
                  backgroundColor: '#28303B'
                },
                headerTintColor: "#FFF",
                headerTitleAlign: "center",
                headerTitleStyle:{
                  fontWeight: "bold"
                }
              }}
            />
            <Stack.Screen
              name="Proyecto"
              component={Proyecto}
              options={ ({route}) => ({
                title: route.params.proyecto.nombre,
                headerStyle: {
                  backgroundColor: '#28303B'
                },
                headerTintColor: "#FFF",
                headerTitleAlign: "center",
                headerTitleStyle:{
                  fontWeight: "bold"
                }
              }) }
            />
          </Stack.Navigator>
        </NavigationContainer>
      </NativeBaseProvider>
    </>
  );
}

export default App;
