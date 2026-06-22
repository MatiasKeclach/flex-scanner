import { useEffect, useState } from "react";
import Scanner from "./Scanner";
import { socket } from "./socket";
import "./App.css";

function App() {
  const [escaneos, setEscaneos] = useState([]);

  useEffect(() => {
    socket.on("nuevo_escaneo", (data) => {
      console.log("Nuevo escaneo recibido:", data);

      setEscaneos((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("nuevo_escaneo");
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      
      <h1>🚚 Flex Scanner</h1>

      {/* SCANNER */}
      <Scanner />

      <hr />

      {/* LISTA EN TIEMPO REAL */}
      <h2>📦 Escaneos en vivo</h2>

      <div style={{ marginTop: 10 }}>
        {escaneos.length === 0 && (
          <p>No hay escaneos todavía</p>
        )}

        {escaneos.map((item, index) => (
          <div
            key={index}
            style={{
              padding: 10,
              marginBottom: 10,
              border: "1px solid #ccc",
              borderRadius: 8
            }}
          >
            <p><b>Código:</b> {item.codigo}</p>
            <p><b>Hora:</b> {new Date(item.timestamp).toLocaleString()}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;