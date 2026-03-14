import { gql } from "@apollo/client";

export const ADD_PRODUCT = gql`

mutation AddProduct($name: String!, $price: Float!, $category: String) {
addProduct(name: $name, price: $price, category: $category) {
id
name
price
}
}

`;

export const DELETE_PRODUCT = gql`

mutation DeleteProduct($id: ID!) {
deleteProduct(id: $id)
}

`;
