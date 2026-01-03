// src/components/CardList.jsx
import { useState } from "react";
import Card from "./Card";

function CardList() {

  const [cards] = useState([
    {
      id: 1,
      title: "React Basics",
      description: "Learn components, JSX and props.",
      imageUrl: "https://via.placeholder.com/200"
    },
    {
      id: 2,
      title: "Hooks",
      description: "Understand useState and useEffect.",
      imageUrl: "https://via.placeholder.com/200"
    },
    {
      id: 3,
      title: "Routing",
      description: "Navigation using react-router.",
      imageUrl: "https://via.placeholder.com/200"
    },
    {
      id: 4,
      title: "State Management",
      description: "Manage data inside components.",
      imageUrl: "https://via.placeholder.com/200"
    },
    {
      id: 5,
      title: "Projects",
      description: "Build real-world React apps.",
      imageUrl: "https://via.placeholder.com/200"
    }
  ]);

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {cards.map((item) => (
        <Card
          key={item.id}
          title={item.title}
          description={item.description}
          imageUrl={item.imageUrl}
        />
      ))}
    </div>
  );
}

export default CardList;
