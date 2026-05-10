import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [crops, setCrops] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [disease, setDisease] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch crops
  const fetchCrops = () => {
    axios.get("http://localhost:8080/all")
      .then(res => setCrops(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  // Add OR Update
  const saveCrop = () => {
    if (!name || !type || !disease) {
      alert("Fill all fields");
      return;
    }

    if (editId === null) {
      // ADD
      axios.post("http://localhost:8080/add", {
        name, type, disease
      }).then(() => {
        fetchCrops();
        clearForm();
      });
    } else {
      // UPDATE
      axios.put(`http://localhost:8080/update/${editId}`, {
        name, type, disease
      }).then(() => {
        fetchCrops();
        clearForm();
      });
    }
  };

  // Delete
  const deleteCrop = (id) => {
    axios.delete(`http://localhost:8080/delete/${id}`)
      .then(() => fetchCrops());
  };

  // Edit
  const editCrop = (crop) => {
    setName(crop.name);
    setType(crop.type);
    setDisease(crop.disease);
    setEditId(crop.id);
  };

  // Clear form
  const clearForm = () => {
    setName("");
    setType("");
    setDisease("");
    setEditId(null);
  };

  return (
  <div style={{ padding: "20px", fontFamily: "Arial" }}>
    <h1 style={{ color: "green" }}>🌾 FarmCare Crops</h1>

    {/* FORM */}
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "10px",
      width: "300px",
      marginBottom: "20px"
    }}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      /><br /><br />

      <input
        placeholder="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      /><br /><br />

      <input
        placeholder="Disease"
        value={disease}
        onChange={(e) => setDisease(e.target.value)}
      /><br /><br />

      <button onClick={saveCrop}>
        {editId === null ? "Add Crop ➕" : "Update Crop ✏️"}
      </button>

      {editId !== null && (
        <button onClick={clearForm} style={{ marginLeft: "10px" }}>
          Cancel ❌
        </button>
      )}
    </div>

    {/* DATA */}
    {crops.map(crop => (
      <div key={crop.id} style={{
        border: "1px solid #ddd",
        padding: "10px",
        marginBottom: "10px",
        borderRadius: "8px",
        width: "300px"
      }}>
        <h3>{crop.name}</h3>
        <p>Type: {crop.type}</p>
        <p>Disease: {crop.disease}</p>

        <button onClick={() => editCrop(crop)}>Edit ✏️</button>
        <button onClick={() => deleteCrop(crop.id)} style={{ marginLeft: "10px" }}>
          Delete ❌
        </button>
      </div>
    ))}
  </div>
);
}

export default App;