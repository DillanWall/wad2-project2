import './App.css';
import Order from './components/Order';

function App() {
  return (
    <div className="container">
      <h1>NowOrder</h1>
      <Order dish="Spaghetti" customer="Bob" table="5" notes="Regular" />
      <Order dish="Lasagne" customer="Alice" table="4" notes="Vegan" />
      <Order dish="Pancakes" customer="Jeff" table="8" notes="Only Strawberries" />
    </div>
  );
}

export default App;