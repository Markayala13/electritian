# K&G Electrical Service - Backend con SendGrid

## Configuración para Hostinger

### 1. Crear cuenta SendGrid (GRATIS)

1. Ve a [sendgrid.com](https://sendgrid.com)
2. **Sign Up Free** → Crear cuenta
3. **Verificar email**
4. **Complete setup** → Choose "Web API"

### 2. Obtener API Key

1. En SendGrid dashboard → **Settings** → **API Keys**
2. **Create API Key**
3. Nombre: "K&G Electrical Website"
4. Permissions: **Full Access** (o Mail Send)
5. **GUARDA LA API KEY** (ejemplo: `SG.abc123...`)

### 3. Verificar email del dominio

1. **Settings** → **Sender Authentication**
2. **Single Sender Verification**
3. Agregar: **Kandgelectricalservice@gmail.com**
4. **Verificar email en Gmail**

### 4. Crear archivo .env

Crea un archivo `.env` en la carpeta `backend/` con:

```env
# Configuración del servidor
PORT=3001

# SendGrid Configuration
SENDGRID_API_KEY=SG.tu_api_key_de_sendgrid_aqui
COMPANY_EMAIL=Kandgelectricalservice@gmail.com

# URL del frontend (para CORS)
FRONTEND_URL=https://tu-dominio.com
```

### 5. Instalar dependencias

```bash
cd backend
npm install
```

### 6. Probar en desarrollo

```bash
npm run dev
```

### 7. Configurar en Hostinger

1. Sube la carpeta `backend/` a tu hosting
2. Configura Node.js en el panel de Hostinger
3. Establece `server.js` como archivo principal
4. **Configura las variables de entorno:**
   - `SENDGRID_API_KEY=SG.tu_api_key...`
   - `COMPANY_EMAIL=Kandgelectricalservice@gmail.com`
   - `FRONTEND_URL=https://tu-dominio.com`

### 8. Frontend

El frontend automáticamente usará `/api/send-email` para enviar emails.

### Endpoints

- `POST /api/send-email` - Enviar email de contacto
- `GET /api/health` - Verificar estado del servidor

### Ventajas de SendGrid

✅ **100% gratis hasta 100 emails/día**
✅ **No depende del cliente configurar Gmail**
✅ **Más confiable que EmailJS**
✅ **API key segura en servidor**
✅ **Emails profesionales con plantillas HTML**

### Notas de Seguridad

✅ **NUNCA** subas el archivo `.env` a GitHub
✅ Las credenciales están **SOLO** en el servidor
✅ El frontend **NO** tiene claves expuestas 