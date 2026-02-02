# 🎨 Tab Customizer - Extensión de Chrome

Una extensión de Chrome que te permite personalizar el color del icono y el nombre de cualquier pestaña.

## Características

- ✨ Cambiar el nombre/título de la pestaña
- 🎨 Cambiar el color del icono (favicon) de la pestaña
- 🔄 Restaurar los valores originales
- 🌈 Colores predefinidos para selección rápida
- 🖌️ Selector de color personalizado

## Instalación

### 1. Generar los iconos

1. Abre el archivo `generate-icons.html` en tu navegador
2. Haz clic en cada enlace de descarga para guardar los iconos
3. Guarda los archivos en la carpeta `icons/` con los nombres:
   - `icon16.png`
   - `icon48.png`
   - `icon128.png`

### 2. Cargar la extensión en Chrome

1. Abre Chrome y ve a `chrome://extensions/`
2. Activa el **"Modo de desarrollador"** (esquina superior derecha)
3. Haz clic en **"Cargar descomprimida"**
4. Selecciona la carpeta `tab_custom` donde está la extensión

## Uso

1. Navega a cualquier página web
2. Haz clic en el icono de **Tab Customizer** en la barra de extensiones
3. Escribe un nuevo nombre para la pestaña (opcional)
4. Selecciona un color para el icono
5. Haz clic en **"Aplicar cambios"**

Para restaurar los valores originales, haz clic en **"Restaurar original"**.

## Notas

- Los cambios son temporales y se perderán al recargar la página
- Algunas páginas con políticas de seguridad estrictas pueden no permitir la modificación
- La extensión no funciona en páginas internas de Chrome (`chrome://`)

## Estructura del proyecto

```
tab_custom/
├── manifest.json       # Configuración de la extensión
├── popup.html          # Interfaz de usuario
├── popup.css           # Estilos
├── popup.js            # Lógica del popup
├── generate-icons.html # Generador de iconos
├── README.md           # Este archivo
└── icons/
    ├── icon16.png      # Icono 16x16
    ├── icon48.png      # Icono 48x48
    └── icon128.png     # Icono 128x128
```

## Licencia

MIT License - Siéntete libre de usar y modificar.
