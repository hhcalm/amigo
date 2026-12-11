# Amigo Secreto – Colegio Adventista de Lota

La página se publica gratis con **GitHub Pages**. Las cuentas y los datos se guardan en **Firebase** (de Google), que también es gratis para un colegio. No necesita ningún computador encendido.

## Qué hace
- **Registro e inicio de sesión**: solo los usuarios registrados pueden participar. Incluye "Olvidé mi contraseña".
- **Varios grupos** (p. ej. "Funcionarios 2026", "8° Básico"): cada grupo tiene su propio código, presupuesto, fecha y sorteo.
- **Sorteo**: nadie se saca a sí mismo y no quedan parejas que se regalen mutuamente. Se puede volver a sortear o reiniciar.
- **Cada participante** ve solo a quién le tocó y la lista de deseos de esa persona.
- **El administrador** ve la tabla completa de quién le regala a quién, y puede agregar, editar, eliminar y reactivar usuarios.
- **La primera persona que se registra queda como administradora.** Regístrate tú primero, apenas publiques la app.
- **Se instala como app**: en Android con el botón "Instalar la app"; en iPhone con Compartir › "Agregar a pantalla de inicio".

La seguridad la imponen las reglas de `firestore.rules`, no solo la pantalla: aunque alguien sepa programar, no puede ver a quién le tocó a otra persona.

## Archivos
- `docs/`: la página (GitHub Pages la publica desde esta carpeta)
  - `index.html`: la app
  - `firebase-config.js`: aquí van los datos de tu proyecto de Firebase
  - `logo.svg`, `icons/`: logo e íconos de la app
  - `manifest.webmanifest`, `sw.js`: lo que permite instalarla
- `firestore.rules`: reglas de seguridad (se pegan en Firebase)

## A) Subir a GitHub
1. En https://github.com/new crea un repositorio llamado `amigo-secreto`, **Public**, y toca **Create repository**.
2. En la página que aparece, toca el enlace **"uploading an existing file"**.
3. Descomprime el .zip y **arrastra todo su contenido** (la carpeta `docs`, `firestore.rules` y `LEEME.md`) a la ventana. Toca **Commit changes**.
4. Ve a **Settings › Pages**. En *Branch* elige `main` y la carpeta **`/docs`** → **Save**.
5. Espera 1–2 minutos. La dirección será `https://TU-USUARIO.github.io/amigo-secreto/`.

## B) Configurar Firebase
1. Entra a https://console.firebase.google.com → **Crear un proyecto** → nombre, p. ej. `amigo-secreto-cal`. Puedes desactivar Google Analytics.
2. **Compilación › Authentication** → Comenzar → *Método de acceso* → habilita **Correo electrónico/contraseña** → Guardar.
3. En Authentication › **Configuración › Dominios autorizados** → Agregar dominio → `TU-USUARIO.github.io`.
4. **Compilación › Firestore Database** → Crear base de datos → ubicación `southamerica-east1` (São Paulo) → modo **producción**.
   Luego pestaña **Reglas** → borra todo, pega el contenido de `firestore.rules` → **Publicar**.
5. ⚙️ **Configuración del proyecto** → en "Tus apps" toca **</>** (Web) → ponle un nombre → **Registrar app**. Copia los valores que aparecen en `firebaseConfig`.
6. En GitHub abre `docs/firebase-config.js` → ícono del lápiz ✏️ → reemplaza cada `PEGAR_AQUI` por tus valores → **Commit changes**.

## C) Empezar
1. Abre `https://TU-USUARIO.github.io/amigo-secreto/` y **regístrate primero**: quedarás como administrador.
2. En *Administrar grupos* crea un grupo. Te da un **código** (ej. `K7P2QX`).
3. Comparte la dirección y el código. Cada persona se registra y entra con el código (o tú las agregas).
4. Cuando estén todos, toca **🎲 Realizar sorteo**.

## Notas
- Si hay que cambiar integrantes después de sortear: "Reiniciar sorteo", ajustar y sortear de nuevo.
- Si cambias `firestore.rules`, vuelve a pegarlas en Firebase › Firestore › Reglas.
