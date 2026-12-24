import { useState } from "react";
import Header from "./components/Header";

function App() {
  const [temp, setTemp] = useState(0);

  return (
    <>
      <h1 className="font-extrabold text-amber-700">hello world</h1>
      <Header />
    </>
  );
}

export default App;
