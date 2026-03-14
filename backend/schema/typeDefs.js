const { gql } = require("apollo-server-express");

const typeDefs = gql`

type Product {
id: ID!
name: String!
price: Float!
category: String
}

type Query {
products: [Product]
product(id: ID!): Product
}

type Mutation {
addProduct(name: String!, price: Float!, category: String): Product
updateProduct(id: ID!, name: String, price: Float, category: String): Product
deleteProduct(id: ID!): String
}

`;

module.exports = typeDefs;
    
