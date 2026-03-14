import { useQuery, useMutation } from "@apollo/client/react";
import { GET_PRODUCTS } from "../graphql/queries";
import { DELETE_PRODUCT } from "../graphql/mutations";

export default function ProductList() {
  const { loading, error, data } = useQuery(GET_PRODUCTS);
  const [deleteProduct, { loading: deleting }] = useMutation(DELETE_PRODUCT, {
    refetchQueries: [{ query: GET_PRODUCTS }],
  });

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error loading products: {error.message}</p>;

  return (
    <div>
      <h2>Products</h2>

      {data.products.length === 0 && <p>No products available</p>}

      {data.products.map((product) => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>

          <button
            onClick={() =>
              deleteProduct({ variables: { id: product.id } })
            }
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      ))}
    </div>
  );
}
