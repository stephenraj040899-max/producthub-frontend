import React, { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);

  const fetchProducts = () => {
    axios
      .get(`http://localhost:8080/products?page=${page}&size=5`)
      .then((res) => setProducts(res.data.content))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:8080/products/${id}`)
      .then(() => fetchProducts())
      .catch(err => console.error(err));
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Products</h2>

      <div className="row">
        {products.map((p) => (
          <div className="col-md-4 mb-4" key={p.id}>
            <div className="card shadow">
              <img
                src={p.imageUrl}
                className="card-img-top"
                alt=""
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5>{p.title}</h5>
                <p>{p.description}</p>
                <p><b>₹{p.price}</b></p>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div className="text-center mt-3">
        <button
          className="btn btn-dark me-2"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span> Page {page + 1} </span>

        <button
          className="btn btn-dark ms-2"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ProductList;