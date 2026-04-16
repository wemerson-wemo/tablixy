import { useEffect, useState } from "react"; //React Hooks UseState speichert Daten im Component
                                             //UseEffect führt Code aus (z.B. Beim Start)

function App() {
  const [menu, setMenu] = useState([]);
  const [order, setOrder] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/menu") //Java Endpoint
      .then((response) => response.json())
      .then((data) => setMenu(data));
  }, []);

  const addToOrder = (item) => {
    setOrder((prevOrder) => [...prevOrder, item]);
    setMessage("");
  };

  const sendOrder = () => {
    fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ items: order })
    })
      .then(response => response.text())
      .then(data => {
          console.log(data);
          setOrder([]); //Bestellung leeren
          setMessage("Bestellung erfolgreich gesendet!")
      });
  };

   // UI anzeigen
  return (
    <div>
      <h1>Tablixy Menu</h1>
      <ul>
        {menu.map((item, index) => ( // für jedes Element in menu: wird ein li erzeugt
          <li key={index}>
            {item.name} - €{item.price.toFixed(2)}
            <button onClick={() => addToOrder(item)}>Bestellen</button>
          </li>
        ))}
      </ul>
      <h2>Bestellung</h2>
      <ul>
        {order.map((item, index) => (
          <li key={index}>
            {item.name} - €{item.price.toFixed(2)}
          </li>
        ))}
      </ul>
      <button onClick={sendOrder} disabled={order.length === 0}>
          Bestellung senden
      </button>
      <p>{message}</p>
    </div>
  );
}

export default App;