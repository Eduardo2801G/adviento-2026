# Calendario de Adviento 🎄 (React + Vite + GitHub)

## Probarlo en tu computadora
```bash
npm install
npm run dev
```
Ábrelo con el modo móvil del navegador (F12 → icono de celular). Sin configurar nada funciona en "modo local".

## Panel de regalos
Toca 5 veces seguidas el corazón ♡ del final, o añade `#admin` al final del enlace.
Por cada día pones una foto, una frase, o las dos, y al guardar el calendario se actualiza.

## Publicarlo con GitHub (gratis)
1. **Crea una cuenta** en github.com y un repositorio **público** nuevo (por ejemplo `adviento-2026`).
2. **Sube esta carpeta** al repositorio. En VS Code: Control de código fuente → *Publish to GitHub*.
   Debe quedar en la rama `main`.
3. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
4. Entra en la pestaña **Actions**, espera a que "Publicar en GitHub Pages" termine en verde (1-2 min).
   Tu enlace será `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
5. **Crea tu token** (la llave para que el panel pueda guardar): GitHub → tu foto → *Settings → Developer settings →
   Personal access tokens → Fine-grained tokens → Generate new token*.
   - *Repository access:* Only select repositories → elige este repositorio.
   - *Permissions → Repository permissions → Contents:* **Read and write**.
   - Copia el token (empieza por `github_pat_`).
6. Abre `TU-ENLACE#admin` en tu celular, pega el token y pon los regalos.
   El token queda guardado solo en tu teléfono; ella no lo necesita.

## Importante
- El repositorio es público: quien lo encuentre podría ver las fotos y frases ya guardadas.
  Ponle un nombre poco obvio y no compartas el enlace del repositorio.
- No compartas tu token con nadie. Si se filtra, bórralo en GitHub y crea otro.
- Una foto nueva aparece en el calendario de ella casi al instante; las frases también.
