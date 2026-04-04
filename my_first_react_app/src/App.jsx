import { useEffect, useState } from "react";
import Search from "./components/Search";

// const Card = ({ title }) => {
//   const [count, setCount] = useState(0);

//   const [hasLiked, setHasLiked] = useState(false);

//   useEffect(() => {
//     console.log("Card component has been rendered");
//   }, [hasLiked]);
//   return (
//     <div
//       className="card"
//       onClick={() => setCount((prevState) => prevState + 1)}
//     >
//       <h1>
//         This movie is: {title}:{count}
//       </h1>
//       <button onClick={() => setHasLiked(!hasLiked)}>
//         {hasLiked ? "Unlike" : "Like"}
//       </button>
//     </div>
//   );
// };
const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>
            Find <span className="text-gradient"> Movies </span>
          </h1>
        </header>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <h1 className="text-white">{searchTerm}</h1>
      </div>
    </main>
  );
};
export default App;
