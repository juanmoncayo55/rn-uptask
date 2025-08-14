import React, {Fragment} from 'react'
import {View} from "react-native";
import { Button, Text, Heading, Box,FlatList,Pressable } from "native-base";
import { useNavigation } from "@react-navigation/native";
import { gql, useQuery } from "@apollo/client";
import globalStyles from "../styles/global";

const OBTENER_PROYECTOS = gql`
	query obtenerProyectos{
		obtenerProyectos{
			id
			nombre
		}
	}
`;

const Proyectos = () => {
	//navigation
	const navigation = useNavigation();

	//Apollo
	const {data, loading, error} = useQuery(OBTENER_PROYECTOS);

	return (
		<View style={[globalStyles.contenedor, {backgroundColor: '#e84347'} ]}>
			<Button
				style={[globalStyles.boton, {marginTop: 30}]}
				onPress={() => navigation.navigate("NuevoProyecto")}
			>
				<Text style={globalStyles.botonTexto}>Nuevo Proyecto</Text>
			</Button>

			<Heading style={globalStyles.subtitulo}>Selecciona un Proyecto</Heading>

			<Box style={globalStyles.contenido}>
				{loading ? <Text>Cargando...</Text> : (
				<FlatList
				          data={data.obtenerProyectos}
				          renderItem={({item, index}) => (
				            <Pressable
				              onPress={() => navigation.navigate("Proyecto", {proyecto: item})}
				              bgColor="white"
				              _pressed={{backgroundColor: "light.300"}}
				            >
				            	<Fragment>
				            		<Box py="3" px="3" borderBottomWidth="1" borderColor="muted.300" >
				            			<Text color="darkText" fontSize={"lg"}>{item.nombre}</Text>
				            		</Box>
				            	</Fragment>
				            </Pressable>
				            )} keyExtractor={(item) => item.id}
				         />
				)}
			</Box>
		</View>
	)
}

export default Proyectos