import axios from "axios";
import { useNavigate,useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ViewProductPage() {
  const navigate = useNavigate();
  const {productId} = useParams();
  const [product, setProduct] = useState({});


  const getProduct = async() =>{
    const response = await axios.get(`http://localhost:4001/products/${productId}`)
    setProduct(response.data.data)
  }

  useEffect(()=>{
    getProduct();
  },[])

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>Name: {product.name}</h2>
        <p>{product.price} THB</p>
        <p>{product.description}</p>
      </div>
      <button onClick={()=>navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
