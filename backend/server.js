const express = require('express');
const sgMail = require('@sendgrid/mail');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Configurar SendGrid
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000', // Para desarrollo
    process.env.FRONTEND_URL, // Para producción
    'https://your-domain.com' // Tu dominio de Hostinger
  ],
  credentials: true
}));
app.use(express.json());

// Verificar configuración de SendGrid al iniciar
const verifySendGrid = async () => {
  try {
    await sgMail.send({
      to: process.env.COMPANY_EMAIL,
      from: process.env.COMPANY_EMAIL,
      subject: 'Test de configuración SendGrid',
      text: 'SendGrid configurado correctamente para K&G Electrical',
      mail_settings: {
        sandbox_mode: {
          enable: false
        }
      }
    });
    console.log('✅ SendGrid configurado correctamente');
  } catch (error) {
    console.log('⚠️  SendGrid no configurado aún:', error.message);
  }
};

// Endpoint para envío de emails
app.post('/api/send-email', async (req, res) => {
  try {
    const { user_name, user_email, message } = req.body;

    // Validaciones básicas
    if (!user_name || !user_email || !message) {
      return res.status(400).json({ 
        success: false, 
        error: 'Todos los campos son requeridos' 
      });
    }

    // Configuración del email
    const msg = {
      to: process.env.COMPANY_EMAIL, // Los emails llegan aquí
      from: process.env.COMPANY_EMAIL, // Debe ser verificado en SendGrid
      subject: `Nuevo mensaje desde K&G Electrical - ${user_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #23272F; color: #FFD700; padding: 20px; text-align: center;">
            <h2>Nuevo Mensaje - K&G Electrical Service</h2>
          </div>
          
          <div style="padding: 20px; background: #f5f5f5;">
            <h3 style="color: #23272F;">Información del Cliente:</h3>
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
              <p><strong>Nombre:</strong> ${user_name}</p>
              <p><strong>Email:</strong> ${user_email}</p>
            </div>
            
            <h3 style="color: #23272F;">Mensaje:</h3>
            <div style="background: white; padding: 15px; border-left: 4px solid #FFD700; border-radius: 8px;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          
          <div style="text-align: center; padding: 20px; background: #23272F; color: #FFD700;">
            <p>Este mensaje fue enviado desde el formulario de contacto</p>
            <p><strong>Responder a:</strong> ${user_email}</p>
            <p style="font-size: 12px; color: #999;">K&G Electrical Service - Electricistas en Los Ángeles</p>
          </div>
        </div>
      `
    };

    // Enviar email
    await sgMail.send(msg);

    console.log(`✅ Email enviado desde: ${user_email} a ${process.env.COMPANY_EMAIL}`);
    res.json({ 
      success: true, 
      message: 'Email enviado correctamente' 
    });

  } catch (error) {
    console.error('❌ Error enviando email:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Error interno del servidor' 
    });
  }
});

// Endpoint de salud del servidor
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'K&G Electrical Backend funcionando correctamente',
    email_service: 'SendGrid',
    timestamp: new Date().toISOString()
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend ejecutándose en puerto ${PORT}`);
  console.log(`📧 Email configurado para: ${process.env.COMPANY_EMAIL}`);
  console.log(`🔑 SendGrid API Key: ${process.env.SENDGRID_API_KEY ? 'Configurada' : 'NO configurada'}`);
  
  // Verificar SendGrid después de 2 segundos
  setTimeout(verifySendGrid, 2000);
}); 