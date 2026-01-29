import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

// Cada núcleo abre su propio canal de comunicación
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!
);

export default async (chunk) => {
  try {
    // 1. Lógica de Transformación (Aquí limpias el JSON)
    const cleanedData = {
      raw_id: chunk.id,
      data: chunk, // Aquí puedes filtrar campos específicos
      processing_core: process.pid
    };

    // 2. Inserción Directa a Supabase
    const { error } = await supabase
      .from('omega_records')
      .insert([cleanedData]);

    if (error) throw error;

    return { status: 'success', pid: process.pid };
  } catch (err) {
    return { status: 'error', message: err.message };
  }
};
