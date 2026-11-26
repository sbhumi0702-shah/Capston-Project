import { useEffect, useState } from "react";

function Products() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    category: ""
  });
  const [editId, setEditId] = useState(null);
  const [searchCategory, setSearchCategory] = useState("");

  // ==========================
  // GET PRODUCTS
  // ==========================
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  // ==========================
  // LOAD PRODUCTS
  // ==========================
  useEffect(() => {
    fetchProducts();
  }, []);

  // ==========================
  // HANDLE INPUT
  // ==========================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ==========================
  // ADD / UPDATE
  // ==========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (editId) {
        // UPDATE
        response = await fetch(`${API_URL}/products/${editId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        });
      } else {
        // ADD
        response = await fetch(`${API_URL}/products`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        });
      }

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Operation failed");
        return;
      }

      if (editId) {
        alert("Product updated successfully!");
      } else {
        alert("Product added successfully!");
      }

      clearForm();
      fetchProducts();
    } catch (error) {
      console.log("Error:", error);
    }
  };

  // ==========================
  // EDIT PRODUCT
  // ==========================
  const handleEdit = (product) => {
    setEditId(product.id || product._id);
    setFormData({
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      category: product.category
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ==========================
  // DELETE PRODUCT
  // ==========================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      console.log("Error deleting product:", error);
    }
  };

  // ==========================
  // SEARCH
  // ==========================
  const handleSearch = async () => {
    if (!searchCategory.trim()) {
      fetchProducts();
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/products/search?q=${encodeURIComponent(searchCategory.trim())}`
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "No products found");
        setProducts([]);
        return;
      }

      setProducts(data);
    } catch (error) {
      console.log("Search error:", error);
    }
  };

  // ==========================
  // CLEAR SEARCH
  // ==========================
  const clearSearch = () => {
    setSearchCategory("");
    fetchProducts();
  };

  // ==========================
  // CLEAR FORM
  // ==========================
  const clearForm = () => {
    setFormData({
      name: "",
      price: "",
      quantity: "",
      category: ""
    });
    setEditId(null);
  };

  return (
    <div className="container product-page">
      {/* ================= FORM ================= */}
      <div className="form-container">
        <h2>{editId ? "✏️ Update Product" : "➕ Add New Product"}</h2>

        <form className="product-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category (e.g. Electronics)"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <button type="submit" className="add-btn">
            {editId ? "Update Product" : "Add Product"}
          </button>

          {editId && (
            <button
              type="button"
              className="cancel-btn"
              onClick={clearForm}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="search-section">
        <h2>🔍 Search Products</h2>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search by product name or category (e.g. Fan, Electronics, Laptop)..."
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
              }
            }}
          />

          <button className="search-btn" onClick={handleSearch}>
            Search
          </button>

          <button className="clear-search-btn" onClick={clearSearch}>
            Show All
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="table-container">
        <div className="table-header">
          <h2>📦 Product List</h2>
          <span>{products.length} Product(s)</span>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="no-data">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id || product._id}>
                  <td>{product.id || product._id}</td>
                  <td>{product.name}</td>
                  <td>₹{product.price}</td>
                  <td>{product.quantity}</td>
                  <td>
                    <span className="category-badge">{product.category}</span>
                  </td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(product.id || product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
