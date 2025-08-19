import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom"

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [deletes, setDeletes] = useState("");

  const getProducts = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios.get("http://localhost:4001/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  const deleteProduct = async (id) => {
    try{
      const results = await axios.delete(`http://localhost:4001/products/${id}`);
      setDeletes(results.data.message);
      setProducts((prevProducts) => prevProducts.filter((product) => product.id !== id));
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getProducts();
  }, []);
  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
        <button><Link to="/createproductpage">Create Product</Link></button>
      </div>
      <div className="product-list">
        {products.map((product) => {
          return (
            <div className="product">
              <div className="product-preview">
                <img
                  src={product.image}
                  alt={product.name}
                  width="250"
                  height="250"
                />
              </div>
              <div className="product-detail">
                <h1>Product name: {product.name} </h1>
                <h2>Product price: {product.price}</h2>
                <p>Product description: {product.description} </p>
                <div className="product-actions">
                  <button className="view-button"><Link to = {`/viewproductpage/${product.id}`}>View</Link></button>
                  <button className="edit-button"><Link to = {`/editproductpage/${product.id}`}>Edit</Link></button>
                </div>
              </div>

              <button className="delete-button" onClick={() => deleteProduct(product.id)}>x</button>
            </div>
          );
        })}
      </div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
    </div>
  );
}

export default HomePage;
