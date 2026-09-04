import React, { Profiler } from "react";
import Header from "./components/Header";
import Card from "./components/Card";

export default function App() {
  const [data, setData] = React.useState([]);
  const [clicked, setClicked] = React.useState(new Set());

  React.useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=20`)
      .then((res) => res.json())
      .then((json) => {
        const detail = json.results.map((pokemon) =>
          fetch(pokemon.url).then((res) => res.json()),
        );
        Promise.all(detail).then((detailedresponse) =>
          setData(detailedresponse),
        );
      });
  }, []);

  function isClicked(name) {
    console.log("clicked")
    
    if (clicked.has(name)) {
      console.log("You Lost");
    } else {
      setClicked((prev) => {
        const newSet = new Set(prev);
        newSet.add(name);
        return newSet;
      });
    }
    console.log(clicked)
  }

  return (
    <>
      <Header />
      <div className="contents">
        {data.map((item) => (
          <Card
            functionsent = {isClicked}
            key={item.id}
            name={item.name}
            image={item.sprites.front_default}
          />
        ))}
      </div>
    </>
  );
}
