import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";

// HTTP link to GraphQL backend
const link = createHttpLink({
  uri: "http://localhost:4000/graphql",
});

// Apollo Client instance
const client = new ApolloClient({
  cache: new InMemoryCache(),
  link,
});

// Render React app
ReactDOM.createRoot(document.getElementById("root")).render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
);
