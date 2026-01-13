import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { useEffect } from "react";

function App() {
  const [message, setMessage] = useState(0);
  useEffect(() => {
    fetch("http://localhost:4000/api/message")
    .then( (res) => res.json())
    .then((data) => setMessage(data.message))
  },[])

  return (
    <>
      <h1 className="text-center text-red-800 font-mono font-bold ">
        welcome the frontend setting side to intract with backend service
      </h1>
      <p className="text-center">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Officia
        voluptate quae veniam odio in tenetur facilis ex nam rem, corporis sunt
        doloribus nihil mollitia vel quo magni suscipit officiis autem possimus?
        Nulla praesentium eum amet architecto repellat, consequatur reiciendis
        repellendus minus eos ad quidem ab optio fugit ut doloribus perferendis.
        Nihil non dignissimos dolores eaque ab incidunt numquam, vel maiores
        molestiae beatae repellendus magnam possimus qui, maxime atque obcaecati
        alias perspiciatis corporis sunt laboriosam sint soluta? Aperiam,
        adipisci eum totam architecto obcaecati quas suscipit odio, nemo animi
        amet molestiae debitis repudiandae praesentium ipsam delectus voluptate!
        Hic totam consectetur nobis reprehenderit.
      </p>
      <p className="text-center bg-gray-100 text-red-600 p-6 font-extrabold">Data is : {message}</p>
      {/* <p className="text-center bg-gray-100 text-red-600 p-6 font-extrabold">{`Data is ${message}`}</p> */} 
      {/* its on you what syntax you want to use  above or below  */}
    </>
  );
}

export default App;
