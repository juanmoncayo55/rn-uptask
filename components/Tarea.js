import React, {Fragment} from 'react'
import {View, StyleSheet, Alert} from "react-native";
import { Button, Text,Pressable, HStack, VStack, Stack, Box, CheckCircleIcon } from "native-base";
import {gql, useMutation} from "@apollo/client";
import AntDesign from 'react-native-vector-icons/AntDesign';
import globalStyles from "../styles/global";

const ACTUALIZAR_TAREA = gql`
	mutation actualizarTarea($id: ID!, $input: TareaInput, $estado: Boolean){
		actualizarTarea(id: $id, input: $input, estado: $estado){
			nombre
			id
			proyecto
			estado
		}
	}
`;

const ELIMINAR_TAREA = gql`
	mutation eliminarTarea($id: ID!){
		eliminarTarea(id: $id)
	}
`;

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


export default function Tarea({tarea, proyectoId}) {

	// state de mutation
	const [actualizarTarea] = useMutation(ACTUALIZAR_TAREA);
	const [eliminarTarea] = useMutation(ELIMINAR_TAREA, {
		update(cache){
			const { obtenerTareas } = cache.readQuery({ //Aqui obtengo las tareas
				query: OBTENER_TAREAS,
				variables: {
					input: {
						proyecto: proyectoId
					}
				}
			});

			cache.writeQuery({ //Aqui las actualizo
				query: OBTENER_TAREAS,
				variables: {
					input: {
						proyecto: proyectoId
					}
				},
				data: {
					obtenerTareas: obtenerTareas.filter( tareaActual => tareaActual.id !== tarea.id )
				}
			});
		}
	});
	/*Cuando usamos el useMutation en el segundo parametro podemos pasarle algunas configuraciones hay una en especifico que nos es muy util y es actualizar el cache de apollo, en el cache se guardan los registros de lo que consultamos en la BD*/
	/*con la funcion update que es propia de las configuraciones de useMutation podemos actualizar el cache este metodo recibe un parametro que es cache, cache puede leer y escribir asimples palabras el cache es el state de la aplicacion que nos da el efecto de tiempo real en la aplicacion */

	const cambiarEstado = async () => {
		try{
			const {data} = await actualizarTarea({
				variables: {
					id: tarea.id,
					input: {
						nombre: tarea.nombre
					},
					estado: !tarea.estado
				}
			})
		} catch (error) {
			console.log(error);
		}
	}

	const eliminarTareaDB = async () => {
		try{
			const {data} = await eliminarTarea({
				variables: {
					id: tarea.id
				}
			});

			console.log(data);
		} catch (error) {
			console.log(error)
		}
	}

	const mostrarEliminar = () => {
		Alert.alert("¿Estás seguro de eliminar esta tarea?",
			"Una Tarea eliminada no se podrá recuperar",
			[{
				text: "Cancelar",
				style: "cancel"
			}, {
				text: "Confirmar",
				onPress: () => eliminarTareaDB()
			}]);
	}

	return (
		<Fragment>
			<Pressable
				bgColor="white"
				_pressed={{backgroundColor: "light.300"}}
				onPress={() => cambiarEstado()}
				onLongPress={() => mostrarEliminar()}
			>
				<Box py="3" px="3" borderBottomWidth="1" borderColor="muted.300">
					<Stack>
						<HStack justifyContent="space-between">
							<VStack>
								<Text bold>{tarea.nombre}</Text>
							</VStack>
							<VStack>
								{ tarea.estado ?
									(<CheckCircleIcon size="md" color="green.500" />) :
									(<CheckCircleIcon size="md" color="#E1E1E1" />)
								}
							</VStack>
						</HStack>
					</Stack>
				</Box>
			</Pressable>
		</Fragment>
	)
}

const styles = StyleSheet.create({
	icono: {

	},
	completo: {
		color: "green"
	},
	incompleto: {
		color: "#E1E1E1"
	}
})