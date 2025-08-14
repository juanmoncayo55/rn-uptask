import { StyleSheet } from "react-native";

const globalStyles = StyleSheet.create({
	contenedor: {
		flex: 1
	},
	contenido: {
		flexDirection: "column",
		justifyContent: "center",
		marginHorizontal: 20,
		flex: 1
	},
	titulo: {
		textAlign: "center",
		marginBottom: 20,
		fontSize: 32,
		color: '#FFF',
		lineHeight: 32,
		fontWeight: "normal"
	},
	input: {
		marginBottom: 20
	},
	inputField: {
		backgroundColor: '#FFF',
		borderRadius: 7,
		paddingLeft: 10,
		fontSize: 16
	},
	boton: {
		backgroundColor: "#28303B"
	},
	botonTexto: {
		textTransform: "uppercase",
		fontWeight: "bold",
		color: "#FFF"
	},
	enlace: {
		color: "#FFF",
		marginTop: 60,
		textAlign: 'center',
		fontWeight: "bold",
		fontSize: 18,
		textTransform: "uppercase"
	},
	subtitulo: {
		textAlign: "center",
		marginBottom: 20,
		fontSize: 26,
		color: '#FFF',
		lineHeight: 26,
		fontWeight: "normal",
		marginTop: 20,
	}
})

export default globalStyles;