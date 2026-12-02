import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

const API_URL = "http://127.0.0.1:8000";
const PERSON_ID = 1;

function MyPlants() {
const [plants, setPlants] = useState([]);
const [plantName, setPlantName] = useState("");
const [plantType, setPlantType] = useState("");
const [location, setLocation] = useState("");
const [loading, setLoading] = useState(false);

const [selectedPlant, setSelectedPlant] = useState(null);
const [history, setHistory] = useState([]);
const [historyLoading, setHistoryLoading] = useState(false);
const [historyError, setHistoryError] = useState("");

// Load plants from backend
const loadPlants = async () => {
try {
const response = await fetch(`${API_URL}/plants/`);


  if (!response.ok) {
    throw new Error("Failed to load plants");
  }

  const data = await response.json();

  setPlants(
    data.filter((plant) => plant.person_id === PERSON_ID)
  );
} catch (error) {
  console.error("Error loading plants:", error);
  alert("Could not load plants. Please check the backend.");
}


};

useEffect(() => {
loadPlants();
}, []);

// Add plant
const handleAddPlant = async (e) => {
e.preventDefault();


if (!plantName.trim() || !plantType.trim()) {
  alert("Please enter plant name and plant type.");
  return;
}

setLoading(true);

try {
  const params = new URLSearchParams({
    person_id: String(PERSON_ID),
    plant_name: plantName.trim(),
    plant_type: plantType.trim(),
    location: location.trim(),
  });

  const response = await fetch(
    `${API_URL}/plants/?${params.toString()}`,
    { method: "POST" }
  );

  if (!response.ok) {
    throw new Error("Failed to add plant");
  }

  const newPlant = await response.json();

  setPlants((previous) => [...previous, newPlant]);
  setPlantName("");
  setPlantType("");
  setLocation("");

  alert("Plant added successfully!");
} catch (error) {
  console.error("Error adding plant:", error);
  alert("Failed to add plant.");
} finally {
  setLoading(false);
}


};

// View analysis history for a plant
const handleViewHistory = async (plant) => {
setSelectedPlant(plant);
setHistory([]);
setHistoryError("");
setHistoryLoading(true);


try {
  const response = await fetch(
    `${API_URL}/plant-analysis/${plant.id}`
  );

  if (!response.ok) {
    throw new Error("Could not load analysis history");
  }

  const data = await response.json();
  setHistory(data);
} catch (error) {
  console.error("Error loading plant history:", error);
  setHistoryError(
    "Could not load history. Please check that the backend is running."
  );
} finally {
  setHistoryLoading(false);
}


};

// Close history
const closeHistory = () => {
setSelectedPlant(null);
setHistory([]);
setHistoryError("");
};

// Delete plant
const handleDelete = async (id) => {
const confirmed = window.confirm(
"Are you sure you want to delete this plant?"
);


if (!confirmed) return;

try {
  const response = await fetch(`${API_URL}/plants/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete plant");
  }

  const data = await response.json();

  if (data.message === "Plant not found") {
    throw new Error("Plant not found");
  }

  setPlants((previous) =>
    previous.filter((plant) => plant.id !== id)
  );

  if (selectedPlant?.id === id) {
    closeHistory();
  }
} catch (error) {
  console.error("Error deleting plant:", error);
  alert(
    "Could not delete this plant. It may have saved analysis records."
  );
}


};

return ( <div className="my-plants-page"> <div className="page-header"> <div> <p className="page-label">🌿 PLANT MANAGEMENT</p> <h1>My Plants</h1> <p>Add and manage the plants you want to monitor.</p> </div>


    <div className="plant-count">
      <span>{plants.length}</span>
      <small>Plants</small>
    </div>
  </div>

  <div className="plant-layout">
    {/* Add Plant Form */}
    <section className="plant-form-card">
      <div className="card-title">
        <div className="card-icon">🌱</div>
        <div>
          <h2>Add New Plant</h2>
          <p>Enter your plant details below.</p>
        </div>
      </div>

      <form onSubmit={handleAddPlant}>
        <div className="form-group">
          <label>Plant Name</label>
          <input
            type="text"
            placeholder="e.g. Rose"
            value={plantName}
            onChange={(e) => setPlantName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Plant Type</label>
          <input
            type="text"
            placeholder="e.g. Flowering Plant"
            value={plantType}
            onChange={(e) => setPlantType(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>
            Location <span>(Optional)</span>
          </label>
          <input
            type="text"
            placeholder="e.g. Garden / Balcony"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="add-plant-button"
          disabled={loading}
        >
          {loading ? "Adding..." : "+ Add Plant"}
        </button>
      </form>
    </section>

    {/* Plant List */}
    <section className="plants-list-card">
      <div className="list-header">
        <div>
          <h2>Your Plants</h2>
          <p>Plants currently added to your collection.</p>
        </div>
      </div>

      {plants.length === 0 ? (
        <div className="empty-plants">
          <div className="empty-icon">🌿</div>
          <h3>No plants added yet</h3>
          <p>Add your first plant using the form.</p>
        </div>
      ) : (
        <div className="plants-list">
          {plants.map((plant) => (
            <div className="plant-item" key={plant.id}>
              <div className="plant-item-icon">🌱</div>

              <div className="plant-info">
                <h3>{plant.plant_name}</h3>
                <p>{plant.plant_type}</p>

                {plant.location && (
                  <span>📍 {plant.location}</span>
                )}
              </div>

              <div className="plant-actions">
                <button
                  type="button"
                  className="history-plant-button"
                  onClick={() => handleViewHistory(plant)}
                >
                  View History
                </button>

                <button
                  type="button"
                  className="delete-plant-button"
                  onClick={() => handleDelete(plant.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  </div>

  {/* Analysis History */}
  {selectedPlant && (
    <section className="plant-history-card">
      <div className="history-header">
        <div>
          <p className="page-label">📋 ANALYSIS RECORDS</p>
          <h2>{selectedPlant.plant_name} — History</h2>
          <p>Previous AI plant health analyses.</p>
        </div>

        <button
          type="button"
          className="close-history-button"
          onClick={closeHistory}
        >
          Close ✕
        </button>
      </div>

      {historyLoading ? (
        <p className="history-message">
          Loading analysis history...
        </p>
      ) : historyError ? (
        <p className="history-error">{historyError}</p>
      ) : history.length === 0 ? (
        <div className="empty-plants">
          <div className="empty-icon">📝</div>
          <h3>No analysis history yet</h3>
          <p>
            Open Plant Check to analyse this plant and save a record.
          </p>
        </div>
      ) : (
        <div className="plant-history-list">
          {history.map((record) => (
            <article className="plant-history-item" key={record.id}>
              <div className="history-record-heading">
                <h3>Analysis #{record.id}</h3>
                <span>Plant ID: {record.plant_id}</span>
              </div>

              <h4>Reported Symptoms</h4>
              <p className="history-symptoms">
                {record.symptoms}
              </p>

              <div className="history-ai-result">
                <h4>AI Analysis Result</h4>
                <div className="markdown-result">
                  <ReactMarkdown>
                    {record.ai_response || "No analysis result saved."}
                  </ReactMarkdown>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )}
</div>

);
}

export default MyPlants;
