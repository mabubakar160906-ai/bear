import { useState } from "react";

function App() {
  // 1. State for the input fields
  const [formData, setFormData] = useState({
    name: "",
    destination: "Lahore",
    vipMeal: false,
  });

  // 2. State for the list of confirmed bookings
  const [bookings, setBookings] = useState([]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // 3. Handle Form Submission
  const handleConfirm = () => {
    if (formData.name.trim() === "") return;

    // Add current form data to the bookings array
    setBookings([...bookings, { ...formData, id: Date.now() }]);

    // Reset form for the next passenger
    setFormData({
      name: "",
      destination: "Lahore",
      vipMeal: false,
    });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">🚌 Daewoo Express Booking System</h2>

      <div className="row">
        {/* FORM SECTION */}
        <div className="col-md-6">
          <div className="card p-4 mb-4 shadow-sm">
            <h4>Add Passenger</h4>
            <div className="mb-3">
              <label className="form-label">Passenger Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter passenger name"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Destination</label>
              <select
                className="form-select"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
              >
                <option>Lahore</option>
                <option>Karachi</option>
                <option>Islamabad</option>
                <option>Peshawar</option>
              </select>
            </div>

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="vipCheck"
                name="vipMeal"
                checked={formData.vipMeal}
                onChange={handleChange}
              />
              <label className="form-check-label" htmlFor="vipCheck">
                Include VIP Meal?
              </label>
            </div>

            <button
              className="btn btn-success w-100"
              onClick={handleConfirm}
              disabled={formData.name.trim() === ""}
            >
              Confirm & Add Passenger
            </button>
          </div>
        </div>

        {/* LIST SECTION */}
        <div className="col-md-6">
          <h4>Confirmed Bookings</h4>
          {bookings.length === 0 ? (
            <p className="text-muted">No bookings confirmed yet.</p>
          ) : (
            bookings.map((ticket) => (
              <div key={ticket.id} className="card border-dark mb-3 shadow-sm">
                <div className="card-header bg-dark text-white d-flex justify-content-between">
                  <span>🎫 Ticket #{ticket.id.toString().slice(-4)}</span>
                  <span className="badge bg-primary">{ticket.destination}</span>
                </div>
                <div className="card-body">
                  <h5 className="card-title">{ticket.name}</h5>
                  <p className="card-text">
                    <strong>Meal Service:</strong> {ticket.vipMeal ? "🍱 VIP Meal Included" : "Standard"}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;