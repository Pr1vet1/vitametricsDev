import { Outlet } from "react-router-dom";
import Header from "./components/Header";  // ← Импорт Header!
import ScrollY from "./components/ScrollY";

function App() {
  return (
    <div className="app">
      <Header />
      <ScrollY />
      <Outlet />
    </div>
  );
}

export default App;
