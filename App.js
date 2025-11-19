// src/App.js

import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";
import Name from './components/Name.js';
import Price from './components/Price.js';
import Description from './components/Description.js';
import Image from './components/image.js';


// Provide your name here:
const firstName = "Idris"; 

function App() {
  return (
     <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "50px" }}>
      <Card style={{ width: "18rem", padding: "20px" }}>
        <Image />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <h3>Hello, {firstName ? firstName : "there"}!</h3>
        {firstName && <img src="https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTGOBRbz97yLEjVyJeU48z5uRVHnf34TJzVlFyNM2NlX5-wBVNMGxpYzdunLCJQ3grQeyzNw3EaJjRc7-tZCwb3VC8&s=19" alt="Mountain" />}
      </div>
    </div>
  );
}

export default App;

