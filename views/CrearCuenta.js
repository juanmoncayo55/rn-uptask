import React, { useState } from 'react'
import { View, TextInput } from 'react-native'
import { Stack, Box, Button, FormControl, Input, Text, Heading, Toast,ScrollView } from "native-base";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from "@react-navigation/native";
import { gql, useMutation } from "@apollo/client";
import globalStyles from "../styles/global";

const NUEVO_USUARIO = gql`
	mutation crearUsuario($input: UsuarioInput) {
	  crearUsuario(input: $input)
	}
`;

const CrearCuenta = () => {

	//State del Formulario
	const [nombre, setNombre] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [mensaje, setMensaje] = useState("");

	// Mutation de Apollo
	const [ crearUsuario ] = useMutation(NUEVO_USUARIO);

	//React Navigation
	const navigation = useNavigation();

	//Accion que envia datos del formulario
	const handleSubmit = async () => {
		//validar
		if(nombre === "" || email === "" || password === ""){
			//muestro un mensaje
			setMensaje("Todos los Campos son Obligatorios");
			return;
		}

		//verificar que el password es correcto
		if(password.length < 6){
			setMensaje("El password debe ser mayor a 6 caracteres");
			return;
		}

		//crea el usuario
		try{
			const { data } = await crearUsuario({
				variables: {
					input: {
						nombre,
						email,
						password
					}
				}
			});

			setMensaje(data.crearUsuario);
			navigation.navigate("Login");
		} catch (error) {
			setMensaje(error.message);
		}


	}

	//Muestra mensaje Toast
	const mostrarMensaje = () => {
		Toast.show({
			description: mensaje
		});
		setMensaje(null); //La unica forma de dejar que emitiera un toast cada vez que escribo es agregando un null en el setMensaje
	}

	return (
		<SafeAreaProvider>
        <SafeAreaView flex={1}>
	<ScrollView
            style={{ flex: 1, height: '100%'}}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ minHeight: '100%' }}
          >
<View style={{backgroundColor: '#e84347', justifyContent: "center", flex: 1}}>
			<Box style={{flexDirection: "column",
		justifyContent: "center",
		marginHorizontal: 20}}>
				<Heading style={globalStyles.titulo}>upTask</Heading>

				<FormControl>
					<Stack style={globalStyles.input}>
						<TextInput
							//fontSize={16}
							placeholder="Nombre"
							//variant="unstyled"
							style={globalStyles.inputField}
							value={nombre}
							onChangeText={value => setNombre(value)}
						/>
					</Stack>
					<Stack style={globalStyles.input}>
						<TextInput
							autoCompleteType="email"
							//fontSize={16}
							placeholder="Email"
							//variant="unstyled"
							style={globalStyles.inputField}
							keyboardType="email-address"
							value={email}
							onChangeText={value => setEmail(value)}
						/>
					</Stack>
					<Stack style={globalStyles.input}>
						<TextInput
							//fontSize={16}
							secureTextEntry={true}
							placeholder="Password"
							//variant="unstyled"
							style={globalStyles.inputField}
							value={password}
							onChangeText={value => setPassword(value)}
						/>
					</Stack>
				</FormControl>

				<Button
					onPress={() => handleSubmit()}
					style={globalStyles.boton}>
					<Text style={globalStyles.botonTexto}>Crear Cuenta</Text>
				</Button>

				{mensaje && mostrarMensaje()}
			</Box>
		</View>
		</ScrollView>
		</SafeAreaView>
      </SafeAreaProvider>
	)
}

export default CrearCuenta