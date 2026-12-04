import "./App.css";
import { API_URL } from "./CONSTANTS";
import Users from "./users";

function App() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <Users baseUrl={API_URL} />
    </div>
  );
}

export default App;
