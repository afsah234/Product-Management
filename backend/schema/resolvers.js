let products = [];

const resolvers = {

Query: {

products: () => products,

product: (_, { id }) => {
return products.find(p => p.id === id);
}

},

Mutation: {

addProduct: (_, { name, price, category }) => {

const newProduct = {
id: Date.now().toString(),
name,
price,
category
};

products.push(newProduct);

return newProduct;

},

updateProduct: (_, { id, name, price, category }) => {

const product = products.find(p => p.id === id);

if (!product) return null;

if (name) product.name = name;
if (price) product.price = price;
if (category) product.category = category;

return product;

},

deleteProduct: (_, { id }) => {

products = products.filter(p => p.id !== id);

return "Product deleted";

}

}

};

module.exports = resolvers;
