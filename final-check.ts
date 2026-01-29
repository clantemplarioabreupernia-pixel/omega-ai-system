import Piscina from 'piscina';
import { resolve } from 'path';

const pool = new Piscina({
  filename: resolve(__dirname, 'worker-ia.ts'),
  maxThreads: 8
});

async function runRealTest() {
  console.log("📡 Iniciando conexión con Supabase a través de la Octava...");
  
  const mockData = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1000,
    timestamp: new Date().toISOString(),
    payload: "Dato de prueba soberano",
    origin: "Codespaces-Omega"
  }));

  try {
    const results = await Promise.all(mockData.map(data => pool.run(data)));
    console.table(results);
    console.log("✅ ¡Prueba Real exitosa! Revisa tu panel de Supabase en la tabla 'omega_records'.");
  } catch (error) {
    console.error("❌ Error en la prueba:", error);
  }
}

runRealTest();
