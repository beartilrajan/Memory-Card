import React, { Profiler } from "react";
import Header from "./components/Header";
import Card from "./components/Card";
import { resumeAndPrerender } from "react-dom/static";

export default function App() {
  const [data, setData] = React.useState([]);
  const [clicked, setClicked] = React.useState(new Set());
  
  const counter = clicked.size;
  React.useEffect(() => {
    const random = new Set();
    while (random.size < 20) {
      random.add(Math.floor(Math.random() * 1025) + 1);
    }
    const detail = Array.from(random).map((id) =>
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) =>
        res.json(),
      ),
    );
    Promise.all(detail).then((detailedresponse) => setData(detailedresponse));
  }, []);

  function shuffleCards(cards) {
    const shuffled = [...cards];
    for (let index = shuffled.length - 1; index > 0; index--) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[randomIndex]] = [
        shuffled[randomIndex],
        shuffled[index],
      ];
    }
    return shuffled;
  }
  function isClicked(name) {
    if (clicked.has(name)) {
      setClicked(new Set());
      alert(`You Lost Your streak was ${counter}`)
    } else {
      setClicked((prev) => {
        const newSet = new Set(prev);
        newSet.add(name);
        return newSet;
      });
    }
    setData((previous) => shuffleCards(previous));
  }
  console.log(clicked);

  return (
    <>
      <Header number={counter} />
      <div className="contents">
        {data.map((item) => (
          <Card
            functionsent={() => isClicked(item.name)}
            key={item.id}
            name={item.name}
            image={item.sprites.front_default}
          />
        ))}
      </div>
    </>
  );
}
