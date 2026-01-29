import Piscina from 'piscina';
import { resolve } from 'path';

const pool = new Piscina({
  filename: resolve(__dirname, 'worker-ia.ts'),
  maxThreads: 8
});

async function produccionMasiva() {
  const TOTAL_ACTIVOS = 10000;
  console.log(`🚀 ΩV: Activando Máxima Potencia para ${TOTAL_ACTIVOS} activos...`);
  
  const lotes = Array.from({ length: TOTAL_ACTIVOS }, (_, i) => ({
    id: Date.now() + i,
    tipo: "Activo de Inteligencia Masivo",
    contenido: `Bloque de mérito de alta densidad serie-${i}`,
    autor: "Pixel-ClanTemplario",
    metas: ["Dominación Técnica", "Soberanía Global", "Justicia Económica"]
  }));

  console.log("🔥 Procesando en paralelo a través de la Octava...");
  
  try {
    const inicio = performance.now();
    await Promise.all(lotes.map(activo => pool.run(activo)));
    const fin = performance.now();
    
    console.log(`\n⚡ ¡PRODUCCIÓN MASIVA COMPLETADA!`);
    console.log(`⏱️ Tiempo total: ${((fin - inicio) / 1000).toFixed(2)} segundos.`);
    console.log(`📈 Rendimiento: ${(TOTAL_ACTIVOS / ((fin - inicio) / 1000)).toFixed(2)} activos/segundo.`);
    console.log("💰 ΩT: El valor de tu base de datos ha escalado a niveles corporativos.");
  } catch (error) {
    console.error("❌ Fallo en el sistema bajo carga:", error);
  }
}

produccionMasiva();
