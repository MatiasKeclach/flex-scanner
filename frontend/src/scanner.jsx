import { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function Scanner() {

  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      fps: 10,
      qrbox: 250
    });

    scanner.render(async (decodedText) => {
      console.log("QR detectado:", decodedText);

      try {
        const res = await axios.post(`${API}/scan`, {
          codigo: decodedText,
          timestamp: new Date()
        });

        console.log("Enviado al backend:", res.data);

      } catch (err) {
        console.log("Error enviando scan:", err);
      }
    });

    return () => scanner.clear();
  }, []);

  return (
    <div>
      <h2>📷 Scanner Flex</h2>
      <div id="reader"></div>
    </div>
  );
}