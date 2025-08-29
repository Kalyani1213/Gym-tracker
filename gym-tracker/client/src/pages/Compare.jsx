import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Compare() {
  const { userId, friendId } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/compare/${userId}/${friendId}`)
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, [userId, friendId]);

  if (!data) return <p>Loading...</p>;

  return (
    <div
      style={{
        background: "linear-gradient(to bottom, #2c003e, #000)",
        minHeight: "100vh",
        padding: "20px",
        color: "white"
      }}
    >
      <h2>Gym Progress Comparison</h2>
      <div
        style={{
          display: "flex",
          gap: "50px",
          marginTop: "30px"
        }}
      >
        <div>
          <h3>{data.user.name}</h3>
          <p>Calories: {data.user.calories}</p>
          <p>Workouts: {data.user.workouts}</p>
        </div>
        <div>
          <h3>{data.friend.name}</h3>
          <p>Calories: {data.friend.calories}</p>
          <p>Workouts: {data.friend.workouts}</p>
        </div>
      </div>
    </div>
  );
}
