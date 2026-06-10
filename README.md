# 🏍️ M&R Taller & Concesionario

Sitio web estático para **M&R**, un taller y concesionario de motos ficticio ubicado en Valencia. Proyecto académico de desarrollo web front-end.

🌐 **Web en producción:** [https://nexuskitkat.github.io/mr-taller-F/](https://nexuskitkat.github.io/mr-taller-F/)

---

## 👥 Miembros del grupo

| Nombre | Rol |
|--------|-----|
| Ivan   | Desarrollo front-end & maquetación |
| Marc   | Diseño visual & contenido |

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| HTML5 | Estructura semántica y accesible (ARIA, landmarks) |
| CSS3 | Estilos: custom properties, Grid, Flexbox, animaciones |
| JavaScript (Vanilla) | Interactividad: filtros, tabs, modal, menú móvil, contadores |

Sin frameworks, sin dependencias externas, sin herramientas de compilación.

---

## 📁 Estructura del proyecto

```
mr-taller-F/
├── index.html                 # Página principal
├── taller.html                # Servicios del taller
├── concesionario.html         # Catálogo general
├── motos-nuevas.html          # Catálogo motos nuevas
├── motos-segunda-mano.html    # Catálogo segunda mano
├── accesorios.html            # Tienda de accesorios
├── logo.png                   # Logotipo
├── styles/
│   ├── main.css               # Variables, reset y layout base
│   └── components.css         # Componentes reutilizables
├── js/
│   └── main.js                # Lógica JavaScript
├── pruebas-comportamiento.md  # Tabla de pruebas funcionales
└── README.md
```

---

## 💻 Previsualizar la web localmente

No se necesita ningún servidor ni instalación. Sigue estos pasos:

**Opción A — Abrir directamente en el navegador**

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/NEXUSKITKAT/mr-taller-F.git
   ```
2. Entra en la carpeta:
   ```bash
   cd mr-taller-F
   ```
3. Abre `index.html` directamente en tu navegador (doble clic).

**Opción B — Con servidor local (recomendado para evitar problemas de rutas)**

Si tienes VS Code, instala la extensión **Live Server** y haz clic en *"Go Live"*.

O con Python:
```bash
python -m http.server 8080
```
Luego abre [http://localhost:8080](http://localhost:8080) en el navegador.

---

## 🚀 GitHub Pages

El sitio está publicado automáticamente desde la rama `main` mediante **GitHub Pages**.

Para activarlo en tu fork:
1. Ve a **Settings → Pages**
2. En *Source*, selecciona la rama `main` y la carpeta `/ (root)`
3. Guarda — en unos segundos estará disponible en `https://TU_USUARIO.github.io/mr-taller-F/`

---

## 📄 Páginas

| Página | Descripción |
|--------|-------------|
| `index.html` | Inicio: hero, servicios y quiénes somos |
| `taller.html` | Servicios, precios y formulario de reserva de cita |
| `concesionario.html` | Stock general con pestañas nuevas / segunda mano |
| `motos-nuevas.html` | Catálogo filtrable por tipo de carnet |
| `motos-segunda-mano.html` | Stock de ocasión con filtros |
| `accesorios.html` | Tienda filtrable por categoría |

---

*Proyecto académico — Ivan & Marc · 2025*
