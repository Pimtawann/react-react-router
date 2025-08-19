import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function EditProductForm() {
  const [editProducts, setEditProducts] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
  });

  const {productId} = useParams();
  const navigate = useNavigate();


  const getProduct = async() =>{
    const response = await axios.get(`http://localhost:4001/products/${productId}`)
    setEditProducts(response.data.data)
  }

  useEffect(()=>{
    getProduct();
  },[])

  const handleSubmit = async(e) => {
    e.preventDefault();
    const response = await axios.put(`http://localhost:4001/products/${productId}`,editProducts)
    navigate("/");
  }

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
            placeholder="Enter name here"
            value={editProducts.name}
            onChange={(e) => setEditProducts((prev)=>({...prev, name: e.target.value}))}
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
            value={editProducts.image}
            onChange={(e) => setEditProducts((prev)=>({...prev, image: e.target.value}))}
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
            value={editProducts.price}
            onChange={(e) => setEditProducts((prev)=>({...prev, price: e.target.value}))}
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
            value={editProducts.description}
            onChange={(e) => setEditProducts((prev)=>({...prev, description: e.target.value}))}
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
