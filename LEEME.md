# Amigo Secreto – Colegio Adventista de Lota

La página se publica gratis con **GitHub Pages**. Los datos se guardan en **Firebase** (de Google), gratis para este uso.

## Cómo funciona
- **El administrador** entra con su cuenta de Google ("Soy administrador" al final de la página). La primera cuenta que entra queda como administradora.
- Crea grupos (p. ej. "Funcionarios 2026", "8° Básico") y escribe los nombres de los participantes, uno por línea.
- La app le da a **cada participante un código personal** (ej. `K7P2-QX9M`) y un enlace. Se envían con el botón **WhatsApp** o **Copiar**.
- **El participante** abre su enlace o escribe su código **una sola vez**: su celular lo recuerda y puede ver a quién le tocó todas las veces que quiera. Sin claves.
- **Sorteo**: nadie se saca a sí mismo y no quedan parejas que se regalen mutuamente. Se puede volver a sortear o reiniciar.
- El administrador ve la tabla completa de quién le regala a quién, y puede editar o eliminar participantes.
- **Se instala como app**: en Android con el botón "Instalar la app"; en iPhone con Compartir › "Agregar a pantalla de inicio" (y luego escribir el código dentro de la app).

## Archivos
- `docs/`: la página (GitHub Pages la publica desde esta carpeta)
- `docs/firebase-config.js`: aquí van los datos del proyecto de Firebase
- `firestore.rules`: reglas de seguridad (se pegan en Firebase)

## A) Subir a GitHub
1. En https://github.com/new crea el repositorio `amigo-secreto`, **Public** → **Create repository**.
2. Toca **"uploading an existing file"** y arrastra la carpeta `docs`, `firestore.rules` y `LEEME.md` → **Commit changes**.
3. **Settings › Pages** → Branch `main`, carpeta **`/docs`** → **Save**.
4. En 1–2 minutos queda en `https://TU-USUARIO.github.io/amigo-secreto/`.

## B) Configurar Firebase
1. https://console.firebase.google.com → **Crear un proyecto** (p. ej. `amigo-secreto-cal`), sin Google Analytics.
2. **Authentication** (en *Seguridad* o *Compilación*) → Comenzar → *Método de acceso* → **Google** → Habilitar → elige tu correo de asistencia → Guardar.
3. Authentication › **Configuración › Dominios autorizados** → Agregar dominio → `TU-USUARIO.github.io`.
4. **Firestore Database** → Crear base de datos → `southamerica-east1` → modo **producción**. Pestaña **Reglas** → pega `firestore.rules` → **Publicar**.
5. ⚙️ **Configuración del proyecto** → "Tus apps" → **</>** → Registrar app → copia los valores de `firebaseConfig`.
6. En GitHub abre `docs/firebase-config.js` → lápiz ✏️ → reemplaza cada `PEGAR_AQUI` → **Commit changes**.

## C) Empezar
1. Abre la dirección de la app → **Soy administrador** → **Entrar con Google** (con tu cuenta). Quedas como administrador.
2. Crea un grupo, pega los nombres, toca **Agregar** y envía a cada uno su enlace.
3. Toca **🎲 Realizar sorteo**.
