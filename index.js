import { registerRootComponent } from 'expo';
//Apollo
import client from "./config/apollo.js";
import { ApolloProvider } from "@apollo/client";

import App from './App';

const upTaskApp = () => (
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
)

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(upTaskApp);