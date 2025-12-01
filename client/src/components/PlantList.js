import React from "react";

const dummyPlants = [
  { id: 1, name: "Monstera Deliciosa", price: "€12", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Ficus Lyrata", price: "€18", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Sansevieria", price: "€9", image: "https://via.placeholder.com/150" },
];

const PlantList = () => {
  return (
    <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
      {dummyPlants.map((plant) => (
        <div key={plant.id} style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "1rem", width: "200px" }}>
          <img src={plant.image} alt={plant.name} style={{ width: "100%", borderRadius: "4px" }} />
          <h3>{plant.name}</h3>
          <p>Startprijs: {plant.price}</p>
          <button>Bied nu</button>
        </div>
      ))}
    </div>
  );
};

export default PlantList;
