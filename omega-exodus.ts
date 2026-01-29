import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_KEY!);

async function iniciarExodo() {
  console.log("🌉 ΩX: Abriendo puentes de transferencia...");

  // Recuperamos los activos con mayor valor de mérito (ΩT)
  const { data, error } = await supabase
    .from('omega_records')
    .select('*')
    .order('valor_q', { ascending: false })
    .limit(100);

  if (error) {
    console.error("❌ Fallo en la conexión del puente:", error.message);
    return;
  }

  console.log(`📦 Empaquetando ${data.length} activos de alto mérito...`);

  const exportacion = {
    metadata: {
      emisor: "Pixel-ClanTemplario",
      protocolo: "Q-Omega-Sovereign-v1",
      total_merito: data.reduce((s, r) => s + parseFloat(r.valor_q), 0).toFixed(2),
      timestamp: new Date().toISOString()
    },
    activos: data.map(r => ({
      sello: r.hash_sello,
      valor: r.valor_q,
      payload: r.data
    }))
  };

  // Simulación de oferta a la Red Global (o exportación a archivo de intercambio)
  const fs = require('fs');
  fs.writeFileSync('omega-exodus-package.json', JSON.stringify(exportacion, null, 2));

  console.log("✅ ΩX: Éxodo completado con éxito.");
  console.log("📄 Archivo 'omega-exodus-package.json' generado para oferta externa.");
  console.log(`✨ Valor total de la oferta: ${exportacion.metadata.total_merito} Unidades Q`);
}

iniciarExodo();
