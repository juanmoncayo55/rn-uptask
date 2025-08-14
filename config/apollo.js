import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
//import { HttpLink } from "apollo-link-http";
import { setContext } from '@apollo/client/link/context';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

const uri = Platform.OS === "ios" ? "http://localhost:4000/" : "http://192.168.18.152:4000/";

const httpLink = createHttpLink({
  uri: uri,
});

const authLink = setContext(async(_, { headers }) => {
  const token = await AsyncStorage.getItem('token');

  return {
  	headers: {
  		...headers,
  		authorization: token ? `Bearer ${token}` : ""
  	}
  }
});

const client = new ApolloClient({
	cache: new InMemoryCache(),
	link: authLink.concat(httpLink)
});


export default client;