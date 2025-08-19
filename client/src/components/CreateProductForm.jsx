import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateProductForm() {
  const [products, setProducts] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    const response = await axios.post("http://localhost:4001/products",products)
    navigate("/");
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
            value={products.name}
            onChange={(e) => setProducts({...products, name: e.target.value})}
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
            value={products.image}
            onChange={(e) => setProducts({...products, image: e.target.value})}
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
            value={products.price}
            onChange={(e) => setProducts({...products, price: e.target.value})}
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
            value={products.description}
            onChange={(e) => setProducts({...products, description: e.target.value})}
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
