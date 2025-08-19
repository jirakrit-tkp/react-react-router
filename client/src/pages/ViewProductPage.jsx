import { Link, useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios";

function ViewProductPage() {
  const [product, setProduct] = useState(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const params = useParams();

  const getProduct = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios(`http://localhost:4001/products/${params.id}`);
      setProduct(results.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [params.id]);
  
  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Product Title</h2>
        <p>Content id:{params.id}</p>
        <img src={product ? product.image : ""} alt="" />
        <p>Product name:{product ? product.name : ""}</p>
        <p>Product price:{product ? product.price : ""}</p>
        <p>Product description:{product ? product.description : ""}</p>
      </div>
      <button><Link to="/">Back to Home</Link></button>
      <div>
      {isError ? <h1>Request failed</h1> : null}
      {isLoading ? <h1>Loading ....</h1> : null}
      </div>
    </div>
  );
}

export default ViewProductPage;
