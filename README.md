# Segurintel — Página de Mantenimiento

Sitio web de mantenimiento con chat de IA (DeepSeek) para **Segurintel — Seguridad Integral**.

## 🚀 Despliegue en Vercel (paso a paso)

### Opción A — Desde GitHub (recomendado)

1. **Sube el proyecto a GitHub**
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/segurintel.git
   git push -u origin main
   ```

2. **Conecta con Vercel**
   - Ve a [vercel.com](https://vercel.com) → **Add New Project**
   - Selecciona tu repositorio `segurintel`
   - Deja todo por defecto → **Deploy**
   - ¡Listo! Vercel asigna una URL automáticamente.

3. **Dominio personalizado (opcional)**
   - En Vercel → Settings → Domains → añade `segurintel.com` o el que tengas.

### Opción B — Vercel CLI

```bash
npm i -g vercel
cd segurintel
vercel
```

Sigue las instrucciones del CLI. En ~30 segundos estará en vivo.

---

## 🤖 Configurar el chat de IA

El chat usa **DeepSeek API** directamente desde el navegador del usuario.

1. Obtén tu API Key en → [platform.deepseek.com](https://platform.deepseek.com)
2. Al visitar el sitio, el usuario ingresa la clave en el campo "API Key de DeepSeek"
3. La clave nunca sale del dispositivo del usuario (no pasa por tu servidor)

> **Modelo usado:** `deepseek-chat` — el más económico y rápido de DeepSeek.

---

## 📁 Estructura del proyecto

```
segurintel/
├── index.html      # Todo el sitio (HTML + CSS + JS en un solo archivo)
├── vercel.json     # Configuración de despliegue y headers de seguridad
└── README.md       # Este archivo
```

---

## ✨ Características

- **Red de partículas** animada e interactiva (reacciona al toque/mouse)
- **Chat desplegable** — drawer desde abajo en móvil, panel lateral en desktop
- **100% mobile-first** — optimizado para iOS y Android
- **Safe area** compatible con notch y barra de navegación
- **Swipe down** para cerrar el chat en móvil
- Countdown regresivo animado
- Barra de progreso shimmer
- Headers de seguridad HTTP incluidos

---

## 🛠 Personalización rápida

| Qué cambiar | Dónde |
|---|---|
| Progreso (73%) | `index.html` → `.progress-fill { width: 73% }` y label |
| Tiempo del countdown | `index.html` → `let s = 2*3600 + 27*60 + 15` |
| Texto del headline | `index.html` → `<h1 class="headline">` |
| Colores | `index.html` → `:root { --cyan: ... }` |
| Mensaje inicial del bot | `index.html` → primer `.msg-bubble` |
