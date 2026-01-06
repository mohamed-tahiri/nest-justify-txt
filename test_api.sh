#!/bin/bash

echo "1. Récupération du token..."
TOKEN_RES=$(curl -s -X POST http://localhost:3000/api/token \
  -H "Content-Type: application/json" \
  -d '{"email": "test@tictactrip.fr"}')
TOKEN=$(echo $TOKEN_RES | sed 's/.*"token":"\([^"]*\)".*/\1/')

echo "Token obtenu : $TOKEN"
echo "-----------------------------------"

echo "2. Test de justification (Proust)..."
# On envoie une phrase courte pour tester
TEXT="Longtemps, je me suis couché de bonne heure. Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n’avais pas le temps de me dire: «Je m’endors.»"

RESULT=$(curl -s -X POST http://localhost:3000/api/justify \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: text/plain" \
  -d "$TEXT")

echo "Résultat :"
echo "$RESULT"
echo "-----------------------------------"
echo "Longueur de la première ligne : $(echo "$RESULT" | head -n 1 | wc -c) caractères (doit être 81 car \n inclus)"