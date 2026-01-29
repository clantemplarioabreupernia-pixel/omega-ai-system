import Piscina from 'piscina';
import { resolve } from 'path';

const pool = new Piscina({
  filename: resolve(__dirname, 'worker-ia.ts'),
  maxThreads: 8
});

async function stressTest() {
  console.log("🔥 Probando los 8 núcleos de la Octava...");
  const tasks = Array.from({ length: 1000 }, (_, i) => pool.run({ id: i, data: "test-payload" }));
  await Promise.all(tasks);
  console.log("⚡ ¡Éxito! Los 8 núcleos procesaron 1000 micro-tareas en paralelo.");
}

stressTest();
