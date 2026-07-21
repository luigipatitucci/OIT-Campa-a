# INSTRUCCIONES DE DEPLOY - Exportación Estática (Subcarpeta)

## ✅ Carpeta `out/` Generada Exitosamente

La exportación estática se ha completado con configuración para subcarpeta. Todos los archivos están listos en:

```
OIT-Campa-a/out/
```

## ⚙️ Configuración Aplicada

El proyecto está configurado para funcionar en la subcarpeta `/oit-casasparticulares/`:

```typescript
// next.config.ts
basePath: '/oit-casasparticulares',
assetPrefix: '/oit-casasparticulares',
output: 'export',
```

**Cambios realizados:**
- ✅ CSS y JavaScript: Rutas absolutas con prefijo `/oit-casasparticulares/`
- ✅ Imágenes: Rutas relativas optimizadas para basePath
- ✅ Exportación estática lista para hosting

## 📦 Contenido de la Exportación

```
out/
├── index.html              (28.44 KB)  - Página principal
├── 404.html                (10.53 KB)  - Página de error
├── robots.txt              (0.27 KB)   - SEO
├── sitemap.xml             (0.27 KB)   - SEO
├── index.txt               (6.92 KB)   - Metadata
├── _next/                              - JavaScript y CSS con basePath
│   └── static/
│       ├── chunks/
│       └── css/
└── images/                             - Todas las imágenes
    ├── benefits/
    │   ├── Bajo-costo.svg
    │   ├── Cobertura-accidentes.svg
    │   ├── Descuento-ganancias.svg
    │   ├── Dos-cafes.svg
    │   ├── Marco-claro.svg
    │   ├── Marco-legal.svg
    │   ├── Rapido-online.svg
    │   ├── Sin-intermediarios.svg
    │   ├── Sin-minimos-horas.svg
    │   └── Tranquilidad.svg
    ├── hero/
    │   └── hero-background.jpg
    └── Cafe.svg
```

## 🚀 Pasos para Subir al Hosting

### 1. Conectar por FTP

Usar tu cliente FTP favorito (FileZilla, WinSCP, etc.) y conectar a tu hosting.

### 2. Navegar a la Carpeta Destino

```
/public_html/oit-casasparticulares/
```

### 3. Subir el Contenido de `out/`

**IMPORTANTE**: Subir el **CONTENIDO** de la carpeta `out/`, NO la carpeta en sí.

Es decir, subir:
```
✅ index.html
✅ 404.html
✅ robots.txt
✅ sitemap.xml
✅ index.txt
✅ _next/       (carpeta completa)
✅ images/      (carpeta completa)
```

La estructura final en el servidor debe ser:
```
/public_html/oit-casasparticulares/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── index.txt
├── _next/
│   └── static/
│       ├── chunks/
│       └── css/
└── images/
    ├── benefits/
    ├── hero/
    └── Cafe.svg
```

### 4. Verificar URL

El sitio estará disponible en:

```
https://planteos.com.ar/oit-casasparticulares/
```

## ✅ Verificación de Rutas

Las rutas están configuradas correctamente:

- **CSS**: `/oit-casasparticulares/_next/static/css/...`
- **JavaScript**: `/oit-casasparticulares/_next/static/chunks/...`
- **Imágenes**: Rutas relativas que se resuelven desde el basePath

## 🔍 Verificación Post-Deploy

Después de subir los archivos, verifica:

1. ✅ **Página principal**: `https://planteos.com.ar/oit-casasparticulares/`
2. ✅ **CSS cargando**: Inspecciona la consola del navegador (no debe haber errores 404)
3. ✅ **JavaScript funcionando**: El botón sticky CTA debe aparecer al hacer scroll
4. ✅ **Imágenes**: Verifica que todas las imágenes carguen correctamente
5. ✅ **Formulario calculadora**: Prueba el calculador de costos
6. ✅ **Responsive**: Verifica en mobile, tablet y desktop
7. ✅ **Links externos**: Verifica que el botón "Registrar ahora" funcione

## ⚠️ Problemas Comunes y Soluciones

### 1. CSS no se aplica / página sin estilos

**Síntoma**: La página se ve sin estilos, solo texto plano

**Causa**: Los archivos CSS no se encuentran

**Solución**:
- Verificar que la carpeta `_next/` se subió completamente
- Verificar permisos: 755 para directorios, 644 para archivos
- Abrir DevTools (F12) → Consola → verificar errores 404
- Verificar que la estructura de carpetas en el servidor coincide con la indicada

### 2. Imágenes no cargan

**Síntoma**: Las imágenes no se muestran (404)

**Causa**: La carpeta `images/` no está en la ubicación correcta

**Solución**:
- Verificar que la carpeta `images/` está en `/public_html/oit-casasparticulares/images/`
- Verificar que contiene las subcarpetas `benefits/` y `hero/`
- Verificar permisos de las imágenes (644)

### 3. Errores 404 en archivos _next/

**Síntoma**: Consola muestra errores 404 para archivos .js o .css

**Solución**:
- Asegurarse que toda la carpeta `_next/` se subió completa
- No renombrar ni mover archivos dentro de `_next/`
- Verificar que la estructura de subcarpetas está intacta

### 4. Página no se ve en subdirectorio

**Síntoma**: Funciona en `planteos.com.ar/` pero no en `planteos.com.ar/oit-casasparticulares/`

**Solución**:
- Verificar que los archivos están en la carpeta correcta
- El sitio DEBE estar en `/public_html/oit-casasparticulares/`
- NO debe estar en `/public_html/` directamente

## ⚙️ Configuración .htaccess (Opcional)

Si tu hosting usa Apache, crea un archivo `.htaccess` en:

```
/public_html/oit-casasparticulares/.htaccess
```

Con el siguiente contenido:

```apache
# Habilitar compresión GZIP
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/x-javascript application/json
</IfModule>

# Headers de seguridad
<IfModule mod_headers.c>
  Header set X-Frame-Options "SAMEORIGIN"
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "origin-when-cross-origin"
</IfModule>

# Cache para archivos estáticos
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

# Redirección 404 personalizada (ajustada para subcarpeta)
ErrorDocument 404 /oit-casasparticulares/404.html

# Forzar HTTPS (si tu hosting tiene SSL) - Descomenta si lo necesitas
# RewriteEngine On
# RewriteCond %{HTTPS} off
# RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## 📊 Información Técnica

- **Tamaño total**: ~2-3 MB
- **Archivos HTML**: ~40 KB
- **JavaScript**: ~103 KB (First Load JS)
- **Imágenes**: ~1-2 MB
- **CSS**: Incluido en `_next/static/css/`
- **Modo**: Static Export (sin Node.js requerido en servidor)
- **BasePath**: `/oit-casasparticulares/`

## 🌐 Sin Servidor Node.js Requerido

Los archivos son HTML estático puro. No necesitas:
- ❌ Node.js en el servidor
- ❌ Base de datos
- ❌ Servidor de aplicaciones
- ❌ Variables de entorno en servidor

Funciona en cualquier hosting que sirva archivos estáticos (Apache, Nginx, hosting compartido).

## 📝 Notas Importantes

1. **Estructura de carpetas**: Mantener la estructura exacta de `out/`
2. **No renombrar archivos**: Especialmente los de `_next/`
3. **Permisos**: 755 para carpetas, 644 para archivos
4. **Cache del navegador**: Usa Ctrl+Shift+R para forzar recarga sin cache
5. **BasePath fijo**: Si cambias la ubicación, necesitas regenerar `out/` con nuevo basePath

## 🔄 Si Necesitas Cambiar la Ubicación

Si en el futuro necesitas mover el sitio a otra subcarpeta o a la raíz:

1. Editar `next.config.ts`:
   - Para raíz: eliminar o comentar `basePath` y `assetPrefix`
   - Para otra subcarpeta: cambiar el valor de ambos

2. Regenerar la exportación:
   ```bash
   npm run build
   ```

3. Subir la nueva carpeta `out/`

---

**✅ Deploy Ready**: La carpeta `out/` está optimizada para funcionar en:

**URL**: `https://planteos.com.ar/oit-casasparticulares/`

**Ubicación en servidor**: `/public_html/oit-casasparticulares/`
