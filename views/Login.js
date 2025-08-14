import React, {useState} from 'react'
import { View, TextInput } from 'react-native'
import { Stack, Box, Button, FormControl, Input, Text, Heading, Toast } from "native-base";
import { useNavigation } from "@react-navigation/native";
import {gql, useMutation} from "@apollo/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import globalStyles from "../styles/global";

const AUTENTICACION_USUARIO = gql`
	mutation autenticacionUsuario($input: AutenticarInput){
		autenticacionUsuario(input: $input) {
			token
		}
	}
`;

const Login = () => {

	//State del Formulario
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [mensaje, setMensaje] = useState("");

	//React Navigation
	const navigation = useNavigation();

	//Apollo Mutation
	const [autenticacionUsuario] = useMutation(AUTENTICACION_USUARIO);

	//Funcion para loguear el usuario
	const handleSubmit = async () => {
		console.log("Sirviendo...")
		//validar
		if(email === "" || password === ""){
			//muestro un mensaje
			setMensaje("Todos los Campos son Obligatorios");
			return;
		}

		//verificar que el password es correcto
		if(password.length < 6){
			setMensaje("El password debe ser mayor a 6 caracteres");
			return;
		}

		//Loguear Usuario
		try{
			const {data} = await autenticacionUsuario({
				variables: {
					input: {
						email,
						password
					}
				}
			});

			const {token} = data.autenticacionUsuario;
			
			//Colocar token en Async Storage
			await AsyncStorage.setItem("token", token);

			console.log(token)

			//Redireccionar a Proyectos
			navigation.navigate("Proyectos");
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
		<View style={[globalStyles.contenedor, {backgroundColor: '#e84347'} ]}>
			<Box style={globalStyles.contenido}>
				<Heading style={globalStyles.titulo}>upTask</Heading>

				<FormControl>
					<Stack style={globalStyles.input}>
						<TextInput
							placeholder="Email"
							//variant="unstyled"
							keyboardType="email-address"
							value={email}
							style={globalStyles.inputField}
							onChangeText={value => setEmail(value) }
						/>
					</Stack>
					<Stack style={globalStyles.input}>
						<TextInput
							secureTextEntry={true}
							placeholder="Password"
							//variant="unstyled"
							value={password}
							style={globalStyles.inputField}
							onChangeText={value => setPassword(value) }
						/>
					</Stack>
				</FormControl>

				{/* isDisabled */}
				<Button
					onPress={() => handleSubmit()}
					style={globalStyles.boton}
				>
					<Text style={globalStyles.botonTexto}>Iniciar Sesión</Text>
				</Button>

				<Text
					onPress={() => navigation.navigate("CrearCuenta")}
					style={globalStyles.enlace}>Crear Cuenta</Text>
			</Box>

			{mensaje && mostrarMensaje()}
		</View>
	)
}

export default Login