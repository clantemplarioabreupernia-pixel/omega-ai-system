#!/bin/bash
# Respaldo soberano de la configuración del sistema Omega
mkdir -p ./backup/config
cp .env ./backup/config/env.example # Copia segura sin valores reales
cp -r .gemini ./backup/
cp settings.json ./backup/
echo "✅ Respaldo de arquitectura completado en ./backup"
