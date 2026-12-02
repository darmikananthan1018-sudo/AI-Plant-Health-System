
import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";
const PERSON_ID = 1;

function PlantCheck() {
  const [plants, setPlants] = useState([]);
  const [plantId, setPlantId] = useState("");

  const [plantName, setPlantName] = useState("");
  const [plantType, setPlantType] = useState("");
  const [location, setLocation] = useState("");
  const [symptoms, setSymptoms] = useState("");

  const [plantImage, setPlantImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [loadingPlants, setLoadingPlants] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadPlants = async () => {
      try {
        const response = await fetch(`${API_URL}/plants/`);

        if (!response.ok) {
          throw new Error("Unable to load plants.");
        }

        const data = await response.json();

        const myPlants = data.filter(
          (plant) => plant.person_id === PERSON_ID
        );

        setPlants(myPlants);

        if (myPlants.length > 0) {
          const firstPlant = myPlants[0];

          setPlantId(String(firstPlant.id));
          setPlantName(firstPlant.plant_name);
          setPlantType(firstPlant.plant_type);
          setLocation(firstPlant.location || "");
        }
      } catch (error) {
        console.error("Error loading plants:", error);
        setErrorMessage(
          "Unable to load plants. Please check the backend server."
        );
      } finally {
        setLoadingPlants(false);
      }
    };

    loadPlants();
  }, []);

  const handlePlantChange = (e) => {
    const selectedId = e.target.value;
    setPlantId(selectedId);

    const selectedPlant = plants.find(
      (plant) => String(plant.id) === selectedId
    );

    if (selectedPlant) {
      setPlantName(selectedPlant.plant_name);
      setPlantType(selectedPlant.plant_type);
      setLocation(selectedPlant.location || "");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrorMessage("Please upload a JPG, PNG, or WEBP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage("Image size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setErrorMessage("");
    setPlantImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setPlantImage(null);
    setImagePreview("");
  };

  const analyzePlant = async (e) => {
    e.preventDefault();

    setErrorMessage("");
    setResult(null);

    if (!plantId || !plantName || !plantType) {
      setErrorMessage("Please select a plant first.");
      return;
    }

    if (!symptoms.trim()) {
      setErrorMessage("Please describe your plant symptoms.");
      return;
    }

    setLoading(true);

    try {
      // FormData sends text fields and the optional image together.
      const formData = new FormData();

      formData.append("plant_id", plantId);
      formData.append("plant_name", plantName);
      formData.append("plant_type", plantType);
      formData.append(
        "location",
        location.trim() || "Not specified"
      );
      formData.append("symptoms", symptoms.trim());

      if (plantImage) {
        formData.append("image", plantImage);
      }

      const response = await fetch(
        `${API_URL}/plant-analysis/`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Plant analysis failed."
        );
      }

      setResult(data.ai_result || data.ai_response);
    } catch (error) {
      console.error("Plant analysis error:", error);

      setErrorMessage(
        error.message ||
          "Unable to analyze the plant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="plant-check-page">
      <div className="plant-check-header">
        <p className="plant-check-label">🌿 AI PLANT CARE</p>

        <h1>Plant Health Check</h1>

        <p>
          Select your plant, upload a photo, describe its
          symptoms, and get an AI-based health suggestion.
        </p>
      </div>

      <section className="plant-check-card">
        <form
          className="plant-check-form"
          onSubmit={analyzePlant}
        >
          <div className="plant-form-group full-width">
            <label>Select Plant</label>

            {loadingPlants ? (
              <p>Loading your plants...</p>
            ) : plants.length === 0 ? (
              <p>
                No plants found. Please add a plant in My Plants
                first.
              </p>
            ) : (
              <select
                value={plantId}
                onChange={handlePlantChange}
                required
              >
                {plants.map((plant) => (
                  <option key={plant.id} value={plant.id}>
                    {plant.plant_name} - {plant.plant_type}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="plant-form-group">
            <label>Plant Name</label>

            <input
              type="text"
              value={plantName}
              readOnly
            />
          </div>

          <div className="plant-form-group">
            <label>Plant Type</label>

            <input
              type="text"
              value={plantType}
              readOnly
            />
          </div>

          <div className="plant-form-group full-width">
            <label>
              Location <span>(Optional)</span>
            </label>

            <input
              type="text"
              value={location}
              readOnly
            />
          </div>
<div className="plant-form-group full-width plant-image-upload">
  <label>Upload Plant Photo (Optional)</label>

            <p>
              Choose a clear photo of your plant. JPG, PNG, or
              WEBP; maximum 5 MB.
            </p>

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
            />

            {imagePreview && (
              <div className="plant-image-preview">
                <p>Selected Plant Photo:</p>

                <img
                  src={imagePreview}
                  alt="Selected plant"
                  style={{
                    display: "block",
                    width: "100%",
                    maxWidth: "300px",
                    borderRadius: "12px",
                    marginTop: "10px",
                    objectFit: "contain",
                  }}
                />

                <button
                  type="button"
                  onClick={removeImage}
                  disabled={loading}
                >
                  Remove Photo
                </button>
              </div>
            )}
          </div>

          <div className="plant-form-group full-width">
            <label>Symptoms</label>

            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="Example: Lower leaves are turning yellow and curling."
              required
            />
          </div>

          {errorMessage && (
            <div
              className="plant-error-message"
              role="alert"
            >
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            className="analyze-button"
            disabled={
              loading ||
              loadingPlants ||
              plants.length === 0
            }
          >
            {loading
              ? "🤖 Analyzing..."
              : "🔍 Analyze Plant"}
          </button>
        </form>
      </section>

      {loading && (
        <div className="analysis-loading">
          <h3>🤖 Analyzing your plant...</h3>

          <p>
            Please wait while AI checks your photo and symptoms.
          </p>
        </div>
      )}

      {result && (
        <div className="analysis-result">
          <h2>🌱 Plant Health Analysis</h2>

          <h3>Possible Issue</h3>
          <p>{result.possible_issue}</p>

          <h3>Explanation</h3>
          <p>{result.explanation}</p>

          <h3>Care Suggestions</h3>
          <ul>
            {result.care_suggestions?.map(
              (suggestion, index) => (
                <li key={index}>{suggestion}</li>
              )
            )}
          </ul>

          <h3>Expert Advice</h3>
          <p>
            {result.expert_advice_needed
              ? "Please consult a plant health expert."
              : "Expert advice may not be necessary at this stage. Monitor your plant."}
          </p>

          <p className="analysis-warning">
            ⚠️ This is an educational AI suggestion and not a
            guaranteed diagnosis.
          </p>
        </div>
      )}
    </div>
  );
}

export default PlantCheck;
