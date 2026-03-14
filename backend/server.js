const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./schema/typeDefs");
const resolvers = require("./schema/resolvers");

async function startServer() {

const app = express();

app.use(cors());

const server = new ApolloServer({
typeDefs,
resolvers
});

await server.start();

server.applyMiddleware({ app });

app.listen(4000, () => {
console.log("Server running on http://localhost:4000/graphql");
});

}

startServer();
