import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
function ViewProductPage() {
  const navigate = useNavigate();
  const params = useParams();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  async function getProduct() {
    try {
    const response = await axios.get(`http://localhost:4001/products/${params.productId}`);
    setName(response.data.data.name);
    setPrice(response.data.data.price);
    setImage(response.data.data.image);
    setDescription(response.data.data.description);
   }catch(error){
    console.log(error);
   }
  }

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{name}</h2>
        <div>
        <img src={image} alt="someproduct"/>
        </div>
        <h2>price:{price}</h2>        
        <h3>{description}</h3>
      </div>
      <button onClick={(() => navigate("/"))}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
