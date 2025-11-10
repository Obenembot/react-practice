import logo from './logo.svg';
import './App.css';
import {UserDashboard} from "./ConditionalRender";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <UserDashboard name={"Tabi"} isAdmin={false}></UserDashboard>

      </header>
    </div>
  );
}

export default App;
