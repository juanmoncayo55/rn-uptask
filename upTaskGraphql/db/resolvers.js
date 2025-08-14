const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Usuario = require('../models/Usuario.js');
const Proyecto = require('../models/Proyecto.js');
const Tarea = require("../models/Tarea.js");
require('dotenv').config({path: 'variables.env'});

//Crea y firma un jsonwebtoken
const crearToken = (usuario, palabraSecreta, expiresIn) => {
	const {id, email, nombre} = usuario;

	return jwt.sign( {id, email, nombre}, palabraSecreta, {expiresIn} );
}

/* Primero defino las funciones en el resolver, con su nombre y lo que retorna */
const resolvers = {
	Query: {
		obtenerProyectos: async (_, {}, context) => {
			const proyectos = await Proyecto.find({creador: context.usuario.id}); //find permite ejecutar la busqueda especificandolo con parametros y da como resultado un arreglo con objetos

			return proyectos;
		},
		obtenerTareas: async (_, {input}, context) => {
			const tareas = await Tarea
				.find({creador: context.usuario.id})
				.where('proyecto')
				.equals(input.proyecto);

			return tareas;
		}
	},
	Mutation: {
		crearUsuario: async (_, {input}) => {
			const {email, password} = input;
			
			const existeUsuario = await Usuario.findOne({email});

			// si el usuario existe
			if(existeUsuario){
				throw new Error('El usuario ya esta registrado');
			}

			try{
				//Hashear password
				const salt = await bcryptjs.genSalt(10);
				input.password = await bcryptjs.hash(password, salt);

				//Registrar nuevo usuario
				const nuevoUsuario = new Usuario(input);

				//Guardando el nuevo usuario en la BD de mongo
				nuevoUsuario.save();

				return "Usuario creado correctamente";
			}catch(error){
				console.log(error)
			}
		},
		autenticacionUsuario: async(_, {input}) => {
			const {email, password} = input;

			//revisar si el usuario existe
			const existeUsuario = await Usuario.findOne({email});

			if(!existeUsuario){
				throw new Error('El Usuario no existe');
			}

			//revisar si el password es correcto
			const passwordCorrecto = await bcryptjs.compare(password, existeUsuario.password); //Si el usuario existe la variable existeUsuario se alamacena con la info del usuario existente
			if(!passwordCorrecto){
				throw new Error('El Password es Incorrecto');
			}

			//dar acceso
			return {
				token: crearToken(existeUsuario, process.env.SECRETA, '2hr')
			}
		},
		nuevoProyecto: async(_, {input}, context) => {

			try{
				const proyecto = new Proyecto(input);

				//Asociar al creador
				proyecto.creador = context.usuario.id;

				//almacenarlo en la base de datos
				const resultado = await proyecto.save();

				return resultado;
			} catch (error) {
				console.log(error)
			}

			console.log("Creando Proyecto")
		},
		actualizarProyecto: async(_, {id, input}, context) => {
			//primero verificar que el proyecto exista
			let proyecto = await Proyecto.findById(id);

			if(!proyecto){
				throw new Error("El Proyecto no existe");
			}

			//verificar que el que edita es quien creo el proyecto
			if(proyecto.creador.toString() !== context.usuario.id){
				throw new Error("No tienes las credenciales necesarias para realizar esta operación");
			}

			//guardar el proyecto
			proyecto = await Proyecto.findOneAndUpdate({_id: id}, input, {new: true}); // new nos retorna el nuevo resultado
			return proyecto;
		},
		eliminarProyecto: async(_, {id}, context) => {
			//primero verificar que el proyecto exista
			let proyecto = await Proyecto.findById(id);

			if(!proyecto){
				throw new Error("El Proyecto no existe");
			}

			//verificar que el que edita es quien creo el proyecto
			if(proyecto.creador.toString() !== context.usuario.id){
				throw new Error("No tienes las credenciales necesarias para realizar esta operación");
			}


			//Eliminar
			await Proyecto.findOneAndDelete({ _id: id });
			
			return "Proyecto Eliminado";
		},
		nuevaTarea: async(_, { input }, context) => {
			try{
				const tarea = new Tarea(input);
				tarea.creador = context.usuario.id;
				const resultado = await tarea.save();

				return resultado
			} catch (error) {
				console.log(error);
			}
		},
		actualizarTarea: async(_, { id, input, estado }, context) => {
			// si la tarea existe o no existe
			let tarea = await Tarea.findById(id);

			if(!tarea) {
				throw new Error("La Tarea no Existe");
			}
			// verificar que quien modifica la tarea es quien la creo
			if(tarea.creador.toString() !== context.usuario.id){
				throw new Error("Usted no es el propietario de esta tarea, no la puede editar");
			}

			input.estado = estado;

			// actualizar la tarea
			tarea = await Tarea.findOneAndUpdate({_id: id}, input, {new: true});
			return tarea;
		},

		eliminarTarea: async(_, { id }, context) => {
			// si la tarea existe o no existe
			let tarea = await Tarea.findById(id);
			console.log("Tarea: ", tarea)

			if(!tarea) {
				throw new Error("La Tarea no Existe");
			}
			// verificar que quien modifica la tarea es quien la creo
			if(tarea.creador.toString() !== context.usuario.id){
				throw new Error("Usted no es el propietario de esta tarea, no la puede editar");
			}

			//Eliminar
			await Tarea.findOneAndDelete({_id: id});

			return "Tarea Eliminada";
		}
	}
}

module.exports = resolvers;