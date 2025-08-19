import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function CreateProductForm() {
  const navigate = useNavigate();
  const [formData,setFormData] = useState({
    name:"",
    image:"",
    price:"",
    description:""
  })

  const handlingOnChacge = (event,field) => {
    setFormData({...formData, [field]:event.target.value})
  }

  const handlingSubmit = async (event) => {
    event.preventDefault();
    
    // ตรวจสอบว่าทุก field ไม่ว่าง
    if (!formData.name.trim() || !formData.image.trim() || !formData.price || !formData.description.trim()) {
      alert("กรุณากรอกข้อมูลให้ครบทุกช่อง");
      return;
    }
    
    // ตรวจสอบ price ต้องเป็นตัวเลขและมากกว่า 0
    if (isNaN(formData.price) || formData.price <= 0) {
      alert("กรุณากรอกราคาเป็นตัวเลขที่มากกว่า 0");
      return;
    }
    
    try {
      const result = await axios.post("http://localhost:4001/products", formData); 
      navigate("/");
    } catch (error) {
      console.error("Error creating product:", error);
    }
  }

  return (
    <form className="product-form" onSubmit={(event)=>handlingSubmit(event)}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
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
            value={formData.image}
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
            value={formData.price}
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
            value={formData.description}
            onChange={(event) => {handlingOnChacge(event,event.target.name)}}
            rows={4}
            cols={30}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
