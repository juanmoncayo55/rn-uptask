import React, { useState } from 'react'
import { View, TextInput } from 'react-native';
import { Stack, Box, Button, FormControl, Input, Text, Heading, Toast } from "native-base";
import { gql, useMutation } from "@apollo/client";
import { useNavigation } from "@react-navigation/native";
import globalStyles from "../styles/global";

const NUEVO_PROYECTO = gql`
	mutation nuevoProyecto($input: ProyectoInput){
	  nuevoProyecto(input: $input){
	    nombre
	    id
	  }
	}
`;

const OBTENER_PROYECTOS = gql`
	query obtenerProyectos{
		obtenerProyectos{
			id
			nombre
		}
	}
`;

const NuevoProyecto = () => {
	//state del componente
	const [nombreProyecto, setNombreProyecto] = useState("");
	const [mensaje, setMensaje] = useState(null);

	//Apollo
	const [ nuevoProyecto ] = useMutation(NUEVO_PROYECTO, {
		update(cache, {data: {nuevoProyecto} }) {
			const { obtenerProyectos } = cache.readQuery({ query: OBTENER_PROYECTOS });
			cache.writeQuery({
				query: OBTENER_PROYECTOS,
				data: { obtenerProyectos: obtenerProyectos.concat([nuevoProyecto]) }
			});
		}
	});

	//Navigation
	const navigation = useNavigation();

	//Envia Proyecto a Base de datos
	const handleSubmit = async () => {
		//Validacion del campo del nombre del proyecto
		if(nombreProyecto == ""){
			setMensaje("El campo del nombre del proyecto es obligatorio.");
			return;
		}

		//guardar la informacion en la base de datos
		try{
			const {data} = await nuevoProyecto({
				variables: {
					input: {
						nombre: nombreProyecto
					}
				}
			});

			setMensaje("Proyecto Creado Correctamente");
			navigation.navigate("Proyectos");
		} catch (error) {
			setMensaje(error.message.replace("GraphQL error:", ""));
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
				<Heading style={globalStyles.subtitulo}>Nuevo Proyecto</Heading>

				<FormControl>
					<Stack style={globalStyles.input}>
						<TextInput
							placeholder="Nombre del Proyecto"
							style={globalStyles.inputField}
							//variant="unstyled"
							//keyboardType="default"
							value={nombreProyecto}
							onChangeText={ texto => setNombreProyecto(texto) }
						/>
					</Stack>
				</FormControl>

				<Button
					onPress={() => handleSubmit()}
					style={globalStyles.boton}
				>
					<Text style={globalStyles.botonTexto}>Crear Proyecto</Text>
				</Button>
			</Box>

			{mensaje && mostrarMensaje()}
		</View>
	)
}

export default NuevoProyecto