import axios  from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function CreateProductForm() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await axios.post("http://localhost:4001/products", product);
      setProduct({
        name: "",
        price: 0,
        image: "",
        description: "",
      })
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  }

  
  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={product.name}
            onChange={(e) => {setProduct({...product, name: e.target.value})}}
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
            value={product.image}
            onChange={(e) => {setProduct({...product, image: e.target.value})}}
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
            value={product.price}
            onChange={(e) => {setProduct({...product, price: Number(e.target.value)})}}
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
            value={product.description}
            onChange={(e) => {setProduct({...product, description: e.target.value})}}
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
