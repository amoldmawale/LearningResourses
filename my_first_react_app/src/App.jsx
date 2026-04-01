import { useEffect, useState } from "react";

const Card = ({ title }) => {
  const [count, setCount] = useState(0);

  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    console.log("Card component has been rendered");
  }, [hasLiked]);
  return (
    <div
      className="card"
      onClick={() => setCount((prevState) => prevState + 1)}
    >
      <h1>
        This movie is: {title}:{count}
      </h1>
      <button onClick={() => setHasLiked(!hasLiked)}>
        {hasLiked ? "Unlike" : "Like"}
      </button>
    </div>
  );
};
const App = () => {
  return (
    <div>
      <h2>Hello Guyz:</h2>
      <Card title="Avatar" />
      <Card title="Kantara" />
      <Card title="Avangers" />
    </div>
  );
};
export default App;
