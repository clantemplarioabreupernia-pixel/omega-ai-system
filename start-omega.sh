#!/bin/bash
echo "🛡️ Verificando integridad de seguridad..."
./.gemini/hooks/block-secrets.sh < .env

if [ $? -eq 0 ]; then
  echo "🚀 Seguridad OK. Lanzando Motor Omega..."
  npx ts-node core-engine.ts
else
  echo "⚠️ Alerta de Seguridad: Credenciales expuestas."
  exit 1
fi
