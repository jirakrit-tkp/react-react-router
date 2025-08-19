import axios from "axios";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

function ViewProductPage() {
  const params = useParams();
  const [product,setProduct] = useState();

  const getData = async (id) => {
    const thisData = await axios.get(`http://localhost:4001/products/${id}`);
    setProduct(thisData.data.data);
  }
  
  useEffect(() => {
    getData(params.productId);
  }, []);

  console.log(product);

  return (
    <div>
      <h1>View Product Page</h1>
      {product ? (
        <div className="view-product-container">
          <h2>{product.name}</h2>
          <p>{product.description}</p>
        </div>
      ) : (
        <div>กำลังโหลดข้อมูล...</div>
      )}
      <Link to="/" className="create-button">Back to Home</Link>
    </div>
  );
}

export default ViewProductPage;
