# Mini Fighter Local Lab

Sitio estático en español que resume dos rutas comunitarias para probar **Mini Fighter** en una sola PC:

1. Remake en Python + Arcade.
2. Cliente clásico + emulador y MariaDB/MySQL en `127.0.0.1`.

## Abrir localmente

Haz doble clic en `index.html`.

También puedes usar un servidor local:

```powershell
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

## Publicar con GitHub Pages

1. Crea un repositorio.
2. Sube `index.html`, `styles.css`, `app.js`, `README.md` y `.nojekyll`.
3. Abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige `main` y `/ (root)`.

## Alcance

Este repositorio contiene solo documentación y diseño web original. No incluye:

- clientes del juego;
- servidores o bases de datos;
- música, sprites, mapas o logotipos oficiales;
- ejecutables o DLL de terceros.

Los enlaces comunitarios deben revisarse de forma independiente. Usa una máquina virtual para archivos desconocidos.

## Fuentes principales

- RaGEZONE, hilo “Mini Fighter Season 3 Files DB Client Tools”.
- Python.org.
- Python Arcade.
- PyInstaller.
- MariaDB.
- GameZone (coreano).
- Bahamut y material taiwanés de referencia.

Consulta la sección **Fuentes** dentro del sitio para enlaces directos y contexto.

## Licencia del sitio

El código HTML, CSS y JavaScript original de esta guía se publica bajo licencia MIT. Las marcas y contenidos de Mini Fighter pertenecen a sus respectivos titulares.
