import { Link, useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EditProductForm() {
  const params = useParams();
  const navigate = useNavigate();
  
  const [product,setProduct] = useState();

  const getData = async (id) => {
    const thisData = await axios.get(`http://localhost:4001/products/${id}`);
    setProduct(thisData.data.data);
  }
  
  useEffect(() => {
    getData(params.productId);
  }, []);

  const handlingOnChacge = (event,field) => {
    setProduct({...product, [field]:event.target.value})
  }

  const handlingSubmit = async (event) => {
    event.preventDefault();
    
    // ตรวจสอบว่าทุก field ไม่ว่าง
    if (!product.name.trim() || !product.image.trim() || !product.price || !product.description.trim()) {
      alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
      return;
    }
    
    // ตรวจสอบ price ต้องเป็นตัวเลขและมากกว่า 0
    if (isNaN(product.price) || product.price <= 0) {
      alert("กรุณากรอกราคาเป็นตัวเลขที่มากกว่า 0");
      return;
    }
    
    try {
      const result = await axios.put(`http://localhost:4001/products/${params.productId}`, product); 
      navigate("/");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  }

  return (
    <form className="product-form" onSubmit={(event)=>handlingSubmit(event)}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={product?.name}
            onChange={(event) => {handlingOnChacge(event,event.target.name)}}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={product?.image}
            onChange={(event) => {handlingOnChacge(event,event.target.name)}}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={product?.price}
            onChange={(event) => {handlingOnChacge(event,event.target.name)}}
          />
        </label>
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={product?.description}
            onChange={(event) => {handlingOnChacge(event,event.target.name)}}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
