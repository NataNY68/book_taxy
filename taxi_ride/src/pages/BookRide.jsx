import { useState } from "react";

export default function BookRide() {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    const pickup = form.get("pickup");
    const drop = form.get("drop");

    if (!pickup || !drop) {
      setError("Both pickup and drop locations are required.");
      return;
    }

    setError("");
    alert("Taxi booked successfully!");
  };

  return (
    <>
      <h1>Book a Ride</h1>
      <form onSubmit={handleSubmit}>
        <input name="pickup" placeholder="Pickup location" />
        <input name="drop" placeholder="Drop location" />
        <button>Book</button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </>
  );
}
