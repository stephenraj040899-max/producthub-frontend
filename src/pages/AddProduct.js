import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    axios.post("http://localhost:8080/products", product)
      .then(() => {
        alert("Product Added!");
        navigate("/products"); // redirect after add
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container mt-5">
      <h2>Add Product</h2>

      <input className="form-control mb-2" name="title" placeholder="Title" onChange={handleChange} />
      <input className="form-control mb-2" name="description" placeholder="Description" onChange={handleChange} />
      <input className="form-control mb-2" name="price" placeholder="Price" onChange={handleChange} />
      <input className="form-control mb-2" name="category" placeholder="Category" onChange={handleChange} />
      <input className="form-control mb-2" name="imageUrl" placeholder="Image URL" onChange={handleChange} />

      <button className="btn btn-success" onClick={addProduct}>
        Add Product
      </button>
    </div>
  );
}

export default AddProduct;