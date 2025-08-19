import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const params = useParams();
  const navigate = useNavigate();

  const getProducts = async() => {
    try {
      const result = await axios.get(`http://localhost:4001/products/${params.id}`)
      setName(result.data.data.name)
      setImage(result.data.data.image)
      setPrice(String(result.data.data.price))
      setDescription(result.data.data.description)
    } catch (error) {
      console.log(error);
      
    }
  }

  const putProducts = async() => {
    try {
      const updateProduct = {
        name: name,
        image: image,
        price: Number(price),
        description: description
      }
      await axios.put(`http://localhost:4001/products/${params.id}`, updateProduct)
    } catch(error) {
      console.log(error)
    }
  }

  const handleSubmit = async(event) => {
    event.preventDefault();
    await putProducts();

    navigate("/");
  }
  
  useEffect(() => {
    getProducts()
  },[params.id])

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            value={name}
            placeholder="Enter name here"
            onChange={(event) => {
              setName(event.target.value)
            }}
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
            value={image}
            placeholder="Enter image url here"
            onChange={(event) => {
              setImage(event.target.value)
            }}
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
            value={price}
            placeholder="Enter price here"
            onChange={(event) => {
              setPrice(event.target.value)
            }}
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
            value={description}
            placeholder="Enter description here"
            onChange={(event) => {
              setDescription(event.target.value)
            }}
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
