import React, {useState} from 'react'
import {View, TextInput} from "react-native";
import { Button, Text, Box, FormControl,Stack,Input, Toast, FlatList} from "native-base";
import {gql, useMutation, useQuery} from "@apollo/client";
import Tarea from "../components/Tarea";
import globalStyles from "../styles/global";

const NUEVA_TAREA = gql`
	mutation nuevaTarea($input: TareaInput){
		nuevaTarea(input: $input){
			nombre
			id
			proyecto
			estado
		}
	}
`; // Tenemos escrito el mutation

const OBTENER_TAREAS = gql`
	query obtenerTareas($input: ProyectoIDInput){
		obtenerTareas(input: $input){
			nombre
			id
			proyecto
			estado
		}
	}
`;

const Proyecto = ({route}) => {
	const [disabledBtn, setDisabledBtn] = useState(false);


	//console.log(route.params.proyecto);
	const {id, nombre} = route.params.proyecto

	//State Proyecto
	const [tarea, setTarea] = useState("");
	const [mensaje, setMensaje] = useState(null);

	//Apollo Mutation
	const [nuevaTarea] = useMutation(NUEVA_TAREA, {
		update(cache, { data: {nuevaTarea} }) {
			const { obtenerTareas } = cache.readQuery({
				query: OBTENER_TAREAS,
				variables: {
					input: {
						proyecto: id
					}
				}
			});

			cache.writeQuery({
				query: OBTENER_TAREAS,
				variables: {
					input: {
						proyecto: id
					}
				},
				data: {
					obtenerTareas: [ ...obtenerTareas, nuevaTarea ]
				}
			})
		}
	}); //Ejecutamos el hook mutation de apollo pasando el gql
	//Apollo Query
	const { data, loading, error } = useQuery(OBTENER_TAREAS, {
		variables: {
			input: {
				proyecto: id
			}
		}
	});

	//Muestra mensaje Toast
	const mostrarMensaje = () => {
		Toast.show({
			description: mensaje
		});
		setMensaje(null); //La unica forma de dejar que emitiera un toast cada vez que escribo es agregando un null en el setMensaje
	}

	//Envio el formulario
	const handleSubmit = async () => {
		setDisabledBtn(true);
		if(tarea === ""){
			setDisabledBtn(false);
			setMensaje("El Nombre de la tarea es Obligatorio");
			return;
		}

		try{
			const {data} = await nuevaTarea({
				variables: {
					input: {
						nombre: tarea,
						proyecto: id
					}
				}
			});

			setTarea("");
			setMensaje("Tarea Creada Correctamente");
			setDisabledBtn(false);
		} catch (error) {
			console.log(error);
		}
	}

	return (
		<View style={[globalStyles.contenedor, {backgroundColor: '#e84347'} ]}>
			<Box style={{marginTop: 20, marginHorizontal: 20}}>
				<FormControl>
					<Stack style={globalStyles.input}>
						<TextInput
							style={globalStyles.inputField}
							placeholder="Nombre de la tarea"
							//variant="unstyled"
							value={tarea}
							onChangeText={ texto => setTarea(texto) }
						/>
					</Stack>
				</FormControl>

				<Button
					isDisabled={disabledBtn}
					style={globalStyles.boton}
					onPress={() => handleSubmit()}
				>
					<Text style={globalStyles.botonTexto}>Crear Tarea</Text>
				</Button>

				<Text style={globalStyles.subtitulo}>Tareas: {nombre}</Text>

				{loading ? <Text>Cargando...</Text> : (
					<FlatList
						data={data.obtenerTareas}
						renderItem={({item}) => (
							<Tarea
								key={item.id}
								tarea={item}
								proyectoId={id}
							/>
						)}
					/>
				)}
			</Box>

			{mensaje && mostrarMensaje()}
		</View>
	)
}

export default Proyecto