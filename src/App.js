import { useEffect, useState } from "react";

function App() {

  const [crops, setCrops] = useState([]);
  const [form, setForm] = useState({
    name: "",
    type: "",
    disease: ""
  });
  const [editId, setEditId] = useState(null);

  const API = "https://farmcare-backend-new-y1se.onrender.com";

  // Fetch crops
  const fetchCrops = () => {
    fetch(`${API}/all`)
      .then(res => res.json())
      .then(data => setCrops(data));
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
      // UPDATE
      fetch(`${API}/update/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      }).then(() => {
        fetchCrops();
        setEditId(null);
        setForm({ name: "", type: "", disease: "" });
      });
    } else {
      // ADD
      fetch(`${API}/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      }).then(() => {
        fetchCrops();
        setForm({ name: "", type: "", disease: "" });
      });
    }
  };

  // Delete
  const deleteCrop = (id) => {
    fetch(`${API}/delete/${id}`, {
      method: "DELETE"
    }).then(() => fetchCrops());
  };

  // Edit
  const editCrop = (crop) => {
    setForm({
      name: crop.name,
      type: crop.type,
      disease: crop.disease
    });
    setEditId(crop.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🌾 FarmCare</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="type"
          placeholder="Type"
          value={form.type}
          onChange={handleChange}
        />
        <input
          name="disease"
          placeholder="Disease"
          value={form.disease}
          onChange={handleChange}
        />
        <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* LIST */}
      {crops.map(crop => (
        <div
          key={crop.id}
          style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            width: "300px"
          }}
        >
          <h3>{crop.name}</h3>
          <p>Type: {crop.type}</p>
          <p>Disease: {crop.disease}</p>

          <button onClick={() => editCrop(crop)}>Edit ✏️</button>
          <button
            onClick={() => deleteCrop(crop.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete ❌
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
