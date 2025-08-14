const { gql } = require("apollo-server");

/* Segundo defino lo que me va a devolver y con el tipo de dato */
const typeDefs = gql`
	type Query {
		obtenerProyectos: [Proyecto]
		obtenerTareas(input: ProyectoIDInput): [Tarea]
	}

	input UsuarioInput {
		nombre: String!
		email: String!
		password: String!
	}

	input AutenticarInput {
		email: String!
		password: String!
	}

	input ProyectoInput {
		nombre: String!
	}

	input TareaInput {
		nombre: String!
		proyecto: String
	}

	input ProyectoIDInput {
		proyecto: String!
	}

	type Token {
		token: String
	}

	type Proyecto {
		nombre: String
		id: ID
	}

	type Tarea {
		nombre: String
		id: ID
		proyecto: String
		estado: Boolean
	}

	type Mutation {
		# Autenticacion
		crearUsuario(input: UsuarioInput) : String
		autenticacionUsuario(input: AutenticarInput) : Token

		# Proyectos
		nuevoProyecto(input: ProyectoInput) : Proyecto
		actualizarProyecto(id: ID!, input: ProyectoInput) : Proyecto
		eliminarProyecto(id: ID!) : String

		# Tareas
		nuevaTarea(input: TareaInput): Tarea
		actualizarTarea(id: ID!, input: TareaInput, estado: Boolean): Tarea
		eliminarTarea(id: ID!) : String
	}
`;

module.exports = typeDefs;