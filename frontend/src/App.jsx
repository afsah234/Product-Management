import AddProduct from "./components/AddProduct";
import ProductList from "./components/ProductList";
import "./App.css";

export default function App(){

return(

<div className="container">

<h1>E-commerce Product Dashboard</h1>

<AddProduct/>

<ProductList/>

</div>

);

}
