import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { ADD_PRODUCT } from "../graphql/mutations";
import { GET_PRODUCTS } from "../graphql/queries";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const [addProduct, { loading, error }] = useMutation(ADD_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  const submitHandler = (e) => {
    e.preventDefault();
    
    addProduct({
      variables: {
        name,
        price: parseFloat(price),
        category,
      },
    });

    setName("");
    setPrice("");
    setCategory("");
  };

  return (
    <form className="form" onSubmit={submitHandler}>
      <h2>Add Product</h2>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button>Add Product</button>

      {loading && <p>Adding product...</p>}
      {error && <p>Error: {error.message}</p>}
    </form>
  );
}
