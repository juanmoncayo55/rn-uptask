const { ApolloServer } = require("apollo-server");
const jwt = require("jsonwebtoken");
require("dotenv").config({path: "variables.env"});

const typeDefs = require('./db/schema.js');
const resolvers = require('./db/resolvers.js');

const conectarDB = require('./config/db.js');

//Conectar a la BD
conectarDB();


/* Definimos nuestro servidor con los typeDefs y resolvers */
const server = new ApolloServer({
	typeDefs,
	resolvers,
	context: ({req}) => { //en este context podemos pasar variables o datos a todos los endpoints de nuestro servidor
		const token = req.headers['authorization'] || ""; //Leemos si viene algo el los headers
		if(token){ //si existe el token
			try{
				const usuario = jwt.verify(token.replace("Bearer ", ""), process.env.SECRETA); //verify nos permite verificar la existencia de un token en nuestra aplicacion

				console.log(usuario);
				return {
					usuario
				}
			}catch(error) {
				console.log(error)
			}
		}
	}
});

/* Lanzamos nuestro servidor */
server.listen({ port: process.env.PORT || 4000 }).then( ({url}) => {
	console.log(`Servidor listo en la URL ${url}`);
} )