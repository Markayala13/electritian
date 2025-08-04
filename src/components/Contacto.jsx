
import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import emailjs from '@emailjs/browser';

export default function Contacto() {
  const { t } = useTranslation();
  const form = useRef();
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const result = await emailjs.sendForm(
        'service_gp73grc',
        'template_xy1dbks',
        form.current,
        'xG8m8azZGL94ju0Im'
      );

      if (result.status === 200) {
        setEnviado(true);
        form.current.reset();
      } else {
        alert(t("contacto.error"));
      }
    } catch (error) {
      console.error('Error enviando email:', error);
      alert(t("contacto.error"));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <section id="contacto" className="bg-[#F5F7FA] py-20">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-[#23272F] mb-8">
          {t("contacto.titulo")}
        </h2>
        <form ref={form} onSubmit={sendEmail} className="bg-white rounded-2xl shadow-xl p-8 flex flex-col gap-6">
          <input
            type="text"
            name="user_name"
            placeholder={t("contacto.nombre")}
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#FFD700]"
          />
          <input
            type="email"
            name="user_email"
            placeholder={t("contacto.correo")}
            required
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#FFD700]"
          />
          <textarea
            name="message"
            placeholder={t("contacto.mensaje")}
            required
            rows={5}
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#FFD700]"
          />
          <button
            type="submit"
            disabled={enviando}
            className={`font-bold py-3 rounded-lg transition ${
              enviando 
                ? 'bg-gray-400 text-white cursor-not-allowed' 
                : 'bg-[#FFD700] text-[#23272F] hover:bg-[#00BFA6] hover:text-white'
            }`}
          >
            {enviando ? t("contacto.enviando") || "Enviando..." : t("contacto.boton")}
          </button>
          {enviado && (
            <div className="text-green-600 font-semibold text-center">
              {t("contacto.exito")}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}