import { useEffect, useState } from "react";

function App() {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    type: "",
    disease: "",
  });
  const [editId, setEditId] = useState(null);

  const API = "https://farmcare-backend-new-y1se.onrender.com";

  const pageStyle = {
    minHeight: "100vh",
    background: "#f4fff4",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
  };

  // Fetch crops
  const fetchCrops = () => {
    fetch(`${API}/all`)
      .then((res) => res.json())
      .then((data) => setCrops(data));
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add or Update
  const handleSubmit = () => {
    if (editId) {
      fetch(`${API}/update/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        fetchCrops();
        setEditId(null);
        setForm({
          name: "",
          type: "",
          disease: "",
        });
      });
    } else {
      fetch(`${API}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        fetchCrops();
        setForm({
          name: "",
          type: "",
          disease: "",
        });
      });
    }
  };

  // Delete
  const deleteCrop = (id) => {
    fetch(`${API}/delete/${id}`, {
      method: "DELETE",
    }).then(() => fetchCrops());
  };

  // Edit
  const editCrop = (crop) => {
    setForm({
      name: crop.name,
      type: crop.type,
      disease: crop.disease,
    });
    setEditId(crop.id);
  };

  return (
    <div style={pageStyle}>
      <h1
        style={{
          color: "#2e7d32",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        🌾 FarmCare Management System
      </h1>

      {/* Form */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        <input
          name="name"
          placeholder="Crop Name"
          value={form.name}
          onChange={handleChange}
          style={{
            padding: "10px",
            margin: "5px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          name="type"
          placeholder="Crop Type"
          value={form.type}
          onChange={handleChange}
          style={{
            padding: "10px",
            margin: "5px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <input
          name="disease"
          placeholder="Disease"
          value={form.disease}
          onChange={handleChange}
          style={{
            padding: "10px",
            margin: "5px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            background: "#2e7d32",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            marginLeft: "10px",
          }}
        >
          {editId ? "Update Crop" : "Add Crop"}
        </button>
      </div>

      {/* Search Box */}
      <div
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search Crop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Crop List */}
      {crops
        .filter((crop) =>
          crop.name.toLowerCase().includes(search.toLowerCase())
        )
        .map((crop) => (
          <div
            key={crop.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "15px",
              marginBottom: "15px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{crop.name}</h3>

            <p>
              <strong>Type:</strong> {crop.type}
            </p>

            <p>
              <strong>Disease:</strong> {crop.disease}
            </p>

            <button
              onClick={() => editCrop(crop)}
              style={{
                background: "#1976d2",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Edit ✏️
            </button>

            <button
              onClick={() => deleteCrop(crop.id)}
              style={{
                background: "#d32f2f",
                color: "white",
                border: "none",
                padding: "8px 15px",
                borderRadius: "6px",
                cursor: "pointer",
                marginLeft: "10px",
              }}
            >
              Delete ❌
            </button>
          </div>
        ))}
    </div>
  );
}

export default App;