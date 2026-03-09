# Proland Óptica – App de Gestión de Consultas

App web privada para registrar y analizar consultas oftalmológicas de Óptica Proland.

---

## 🚀 Cómo publicar en GitHub Pages (gratis)

### Paso 1 – Crear el repositorio en GitHub

1. Ir a [github.com](https://github.com) e iniciar sesión
2. Hacer click en **New** (botón verde)
3. Nombre del repo: `proland-consultas` (o el que quieras)
4. Marcarlo como **Private** (solo vos podés verlo)
5. Hacer click en **Create repository**

### Paso 2 – Subir los archivos

1. En la página del repo vacío, hacer click en **uploading an existing file**
2. Arrastrar los 3 archivos: `index.html`, `style.css`, `app.js`
3. Hacer click en **Commit changes**

### Paso 3 – Activar GitHub Pages

1. Ir a **Settings** (⚙️) del repositorio
2. En el menú izquierdo: **Pages**
3. En **Source**: seleccionar `Deploy from a branch`
4. Branch: `main` · Folder: `/ (root)`
5. Hacer click en **Save**

### Paso 4 – Acceder a la app

Después de 1-2 minutos, la app estará disponible en:
```
https://TU-USUARIO.github.io/proland-consultas/
```

> ⚠️ **Repositorio privado + GitHub Pages**: En cuentas gratuitas, GitHub Pages solo funciona en repos **públicos**. Si querés mantenerlo privado, necesitás GitHub Pro (aprox. $4/mes) o usar un repositorio público con una ruta no obvia (como un hash en el nombre).

---

## 🔑 Configurar la API Key de Gemini

1. Ir a [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Hacer click en **Create API Key**
3. Copiar la clave generada
4. En la app, hacer click en el botón **⚙️ API Key** (arriba a la derecha)
5. Pegar la clave y guardar

La clave se guarda localmente en el dispositivo (localStorage) y no se comparte con nadie.

---

## 📋 Funcionalidades

| Función | Descripción |
|---|---|
| **Dashboard** | Cierre del día con activos, pasivos y utilidad automática |
| **Pacientes** | Tabla completa de los 48 pacientes del 06/03/2026 + buscador |
| **Cargar Planilla** | Subí una foto → la IA (Gemini) transcribe todos los datos |
| **Historial** | Lista de todas las consultas registradas |

---

## 📁 Archivos del proyecto

```
├── index.html   ← Estructura de la app
├── style.css    ← Diseño visual (dark mode)
├── app.js       ← Lógica, datos y conexión con Gemini IA
└── README.md    ← Este archivo
```
