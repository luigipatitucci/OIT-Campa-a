# 🔧 Guía de Compilación Local y Deploy a Ferozo

## ✅ PROBLEMA RESUELTO

**Qué se corrigió:**
- `next.config.ts` aplicaba `basePath: '/oit-casasparticulares'` en **todos los entornos**
- Esto rompía el dev server local porque intentaba servir en `/oit-casasparticulares/`

**Solución implementada:**
- `basePath` y `assetPrefix` ahora **solo se aplican en producción**
- En desarrollo local, el proyecto corre en la raíz: `http://localhost:3000/`
- Para export a Ferozo, se genera con el prefijo correcto

---

## 🚀 Comandos para Usar

### 1️⃣ **Desarrollo Local** (sin basePath)

```bash
npm run dev
```

- Corre en: `http://localhost:3000/`
- No aplica `/oit-casasparticulares`
- Perfecto para desarrollo

### 2️⃣ **Build para Producción / Export a Ferozo** (con basePath)

```bash
npm run build
```

o 

```bash
npm run export
```

- Genera carpeta `out/` con archivos estáticos
- Incluye `basePath: '/oit-casasparticulares'`
- Listo para subir a Ferozo en `/oit-casasparticulares/`

### 3️⃣ **Limpiar Build** (si hay problemas)

```bash
npm run clean
```

o manualmente:

```bash
rm -rf .next out tsconfig.tsbuildinfo
```

En Windows PowerShell:

```powershell
Remove-Item -Recurse -Force .next, out, tsconfig.tsbuildinfo
```

---

## 📁 Archivos Modificados

### ✅ `next.config.ts`
```typescript
// Ahora verifica NODE_ENV y solo aplica basePath en producción
const isProd = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  output: 'export',
  
  // Solo en producción ⬇️
  ...(isProd && {
    basePath: '/oit-casasparticulares',
    assetPrefix: '/oit-casasparticulares',
  }),
  // ...
};
```

### ✅ `.env.local` (nuevo - NO se sube a git)
```bash
# Para desarrollo local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NODE_ENV=development
```

### ✅ `.env.production` (nuevo - SÍ se sube a git)
```bash
# Para build de producción
NEXT_PUBLIC_SITE_URL=https://www.example.com/oit-casasparticulares
NODE_ENV=production
```

### ✅ `package.json` - Scripts actualizados
```json
"scripts": {
  "dev": "next dev",               // Desarrollo local
  "build": "next build",           // Build producción
  "export": "next build",          // Alias para export
  "clean": "rm -rf .next out ..."  // Limpieza
}
```

---

## 🎯 Workflow Recomendado

### Durante Desarrollo:
```bash
npm run dev
```
→ Abre: `http://localhost:3000/`

### Antes de Deploy:
1. Limpia build anterior:
   ```bash
   npm run clean
   ```

2. Genera export:
   ```bash
   npm run build
   ```

3. Verifica carpeta `out/`:
   - Debe contener todos los archivos estáticos
   - Assets en `out/_next/`
   - HTML en raíz

4. Sube carpeta `out/` a Ferozo en:
   ```
   /oit-casasparticulares/
   ```

---

## 🔍 Verificación

### Local funciona si:
- `npm run dev` inicia sin errores
- Abre en `http://localhost:3000/` (sin subcarpeta)
- Todas las imágenes cargan correctamente
- No hay errores 404

### Export funciona si:
- `npm run build` completa sin errores
- Carpeta `out/` se genera
- Archivos HTML tienen rutas relativas correctas
- Assets apuntan a `_next/` con basePath

---

## 🐛 Troubleshooting

### Si sigue sin funcionar en local:

1. **Limpia todo:**
   ```bash
   npm run clean
   rm -rf node_modules package-lock.json
   npm install
   npm run dev
   ```

2. **Verifica NODE_ENV:**
   ```bash
   echo $env:NODE_ENV  # PowerShell
   echo $NODE_ENV      # Bash
   ```
   Debe ser `development` o vacío en local.

3. **Verifica puerto:**
   Si puerto 3000 está ocupado:
   ```bash
   npm run dev -- -p 3001
   ```

### Si export no incluye basePath:

1. **Verifica NODE_ENV en build:**
   ```bash
   set NODE_ENV=production && npm run build  # Windows CMD
   $env:NODE_ENV="production"; npm run build # PowerShell
   NODE_ENV=production npm run build         # Bash
   ```

2. **Verifica .env.production existe**

---

## ✅ Checklist Final

- [x] `next.config.ts` corregido con `isProd`
- [x] `.env.local` creado (desarrollo)
- [x] `.env.production` creado (producción)
- [x] Scripts actualizados en `package.json`
- [x] `.gitignore` ignora `.env.local`
- [x] Sin rutas hardcodeadas con `/oit-casasparticulares` en código fuente

---

## 📞 Próximos Pasos

1. Ejecuta:
   ```bash
   npm run clean
   npm run dev
   ```

2. Verifica que local funciona en `http://localhost:3000/`

3. Si funciona, prueba el build:
   ```bash
   npm run build
   ```

4. Verifica carpeta `out/` generada correctamente

5. Sube `out/` a Ferozo

---

**Documentado por:** GitHub Copilot  
**Fecha:** 2026-06-21  
**Versión Next.js:** 15.0.0
