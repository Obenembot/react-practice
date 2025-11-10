import logo from './logo.svg';
import './App.css';
import {UserDashboard} from "./ConditionalRender";

function App() {
    return (
        <div className="App">
            <header className="App-header">
                <img src={logo} className="App-logo" alt="logo"/>

            </header>
            <UserDashboard name={"Sampson"} isAdmin={true}></UserDashboard>
        </div>
    );
}

export default App;
