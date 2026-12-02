import { useEffect, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

function PeopleManagement() {
  const [people, setPeople] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  // Load people
  useEffect(() => {
    fetch(`${API_URL}/people/`)
      .then((response) => response.json())
      .then((data) => {
        setPeople(data);
      })
      .catch((error) => {
        console.error("Error loading people:", error);
      });
  }, []);

  // Add person
  const handleAddPerson = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter a name.");
      return;
    }

    setLoading(true);

    try {
      const params = new URLSearchParams({
        name: name,
        email: email,
      });

      const response = await fetch(
        `${API_URL}/people/?${params.toString()}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add person");
      }

      const newPerson = await response.json();

      setPeople((prevPeople) => [...prevPeople, newPerson]);

      setName("");
      setEmail("");

      alert("Person added successfully!");
    } catch (error) {
      console.error("Error adding person:", error);
      alert("Failed to add person.");
    } finally {
      setLoading(false);
    }
  };

  // Delete person
  const handleDeletePerson = async (id) => {
    try {
      const response = await fetch(`${API_URL}/people/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete person");
      }

      setPeople((prevPeople) =>
        prevPeople.filter((person) => person.id !== id)
      );
    } catch (error) {
      console.error("Error deleting person:", error);
      alert("Failed to delete person.");
    }
  };

  return (
    <div className="people-page">

      <div className="people-header">
        <p className="people-label">👥 PEOPLE MANAGEMENT</p>

        <h1>People Management</h1>

        <p>
          Add and manage people who own and monitor plants.
        </p>
      </div>

      <div className="people-layout">

        {/* Add Person */}
        <section className="people-card">

          <div className="people-card-title">
            <div className="people-card-icon">
              👤
            </div>

            <div>
              <h2>Add Person</h2>
              <p>Enter the person's details.</p>
            </div>
          </div>

          <form onSubmit={handleAddPerson}>

            <div className="people-form-group">
              <label>Name</label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Example: Darmii"
              />
            </div>

            <div className="people-form-group">
              <label>
                Email <span>(Optional)</span>
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Example: darmii@example.com"
              />
            </div>

            <button
              type="submit"
              className="add-person-button"
              disabled={loading}
            >
              {loading ? "Adding..." : "+ Add Person"}
            </button>

          </form>

        </section>

        {/* People List */}
        <section className="people-card">

          <div className="people-card-title">
            <div className="people-card-icon">
              👥
            </div>

            <div>
              <h2>People</h2>
              <p>People currently registered in the system.</p>
            </div>
          </div>

          {people.length === 0 ? (

            <div className="no-people">

              <div className="no-people-icon">
                👥
              </div>

              <h3>No people added yet</h3>

              <p>
                Add a person using the form.
              </p>

            </div>

          ) : (

            <div className="people-list">

              {people.map((person) => (

                <div className="person-item" key={person.id}>

                  <div className="person-avatar">
                    👤
                  </div>

                  <div className="person-info">

                    <h3>{person.name}</h3>

                    {person.email && (
                      <p>{person.email}</p>
                    )}

                  </div>

                  <button
                    className="delete-person-button"
                    onClick={() => handleDeletePerson(person.id)}
                  >
                    Delete
                  </button>

                </div>

              ))}

            </div>

          )}

        </section>

      </div>

    </div>
  );
}

export default PeopleManagement;