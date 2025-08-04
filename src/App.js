//import React, { useState } from "react";
import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Acerca from "./components/Acerca";
import Galeria from "./components/Galeria";
import PorQueEscogernos from "./components/PorQueEscogernos";
import Reviews from "./components/Reviews";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Servicios from "./components/Servicios";
import "./i18n";
import { Helmet } from "react-helmet";

function App() {
  return (
    <div>
      <Helmet>
        {/* Favicon */}
        <link rel="icon" type="image/png" href="/K&G Logo(1).png" />
        <link rel="apple-touch-icon" href="/K&G Logo(1).png" />
        
        {/* Título optimizado para SEO */}
        <title>Electricista en Los Ángeles | K&G Electrical Service | 24/7 | Licencia #1041959 | (818) 481-0531</title>
        
        {/* Meta description mejorada para SEO */}
        <meta
          name="description"
          content="⚡ Electricista profesional en Los Ángeles con licencia #1041959. Servicios eléctricos residenciales y comerciales 24/7. Instalación, reparación, paneles eléctricos, LED, cargadores Tesla, Smart Home. Más de 20 años de experiencia. ¡Llamar ahora! (818) 481-0531"
        />
        
        {/* Keywords específicas para electricistas - SEO optimizado */}
        <meta
          name="keywords"
          content="electricista Los Angeles, electricista cerca de mi, electricista 24 horas, electricista urgente, instalación eléctrica, reparación eléctrica, panel eléctrico, electricista residencial, electricista comercial, cargador Tesla, instalación LED, smart home, electricista barato, electricista profesional, licencia eléctrica, electricista certificado, electricista hispano, electricista español, electricista California, electricista licenciado"
        />
        
        {/* Meta tags adicionales para SEO */}
        <meta name="author" content="K&G Electrical Service" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow" />
        <meta name="language" content="Spanish" />
        <meta name="geo.region" content="US-CA" />
        <meta name="geo.placename" content="Los Angeles, California" />
        <meta name="geo.position" content="34.0522;-118.2437" />
        <meta name="ICBM" content="34.0522, -118.2437" />
        
        {/* Open Graph para redes sociales - Imagen actualizada */}
        <meta property="og:title" content="Electricista en Los Ángeles | K&G Electrical Service | 24/7 | Licencia #1041959" />
        <meta
          property="og:description"
          content="⚡ Electricista profesional en Los Ángeles con licencia #1041959. Servicios eléctricos residenciales y comerciales 24/7. Más de 20 años de experiencia. ¡Llamar ahora! (818) 481-0531"
        />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://kandgelectricalservice.com/team.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content="https://kandgelectricalservice.com/" />
        <meta property="og:site_name" content="K&G Electrical Service" />
        <meta property="og:locale" content="es_US" />
        
        {/* Twitter Card - Imagen actualizada */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Electricista en Los Ángeles | K&G Electrical Service | 24/7" />
        <meta name="twitter:description" content="⚡ Electricista profesional en Los Ángeles con licencia #1041959. Servicios 24/7. ¡Llamar ahora! (818) 481-0531" />
        <meta name="twitter:image" content="https://kandgelectricalservice.com/team.jpg" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://kandgelectricalservice.com/" />
        
        {/* Structured Data mejorado para Local Business - SEO */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "K&G Electrical Service",
            "alternateName": "K&G Electric",
            "description": "⚡ Electricista profesional en Los Ángeles con licencia #1041959. Servicios eléctricos residenciales y comerciales 24/7. Instalación, reparación, paneles eléctricos, LED, cargadores Tesla, Smart Home.",
            "url": "https://kandgelectricalservice.com/",
            "telephone": "+1-818-481-0531",
            "email": "Kandgelectricalservice@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Los Angeles",
              "addressRegion": "CA",
              "addressCountry": "US",
              "postalCode": "90001"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 34.0522,
              "longitude": -118.2437
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "priceRange": "$$",
            "currenciesAccepted": "USD",
            "paymentAccepted": "Cash, Credit Card, Check",
            "areaServed": "Los Angeles, CA",
            "serviceArea": {
              "@type": "GeoCircle",
              "geoMidpoint": {
                "@type": "GeoCoordinates",
                "latitude": 34.0522,
                "longitude": -118.2437
              },
              "geoRadius": "50000"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Servicios Eléctricos",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Instalación Eléctrica Residencial",
                    "description": "Instalación eléctrica completa para casas y departamentos"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Reparación Eléctrica",
                    "description": "Reparación de problemas eléctricos urgentes"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Instalación de Paneles Eléctricos",
                    "description": "Instalación y actualización de paneles eléctricos"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Instalación de Cargadores Tesla",
                    "description": "Instalación profesional de cargadores para vehículos eléctricos"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Instalación LED",
                    "description": "Instalación de iluminación LED moderna y eficiente"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Smart Home",
                    "description": "Soluciones inteligentes para el hogar"
                  }
                }
              ]
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "50",
              "bestRating": "5",
              "worstRating": "1"
            },
            "image": "https://kandgelectricalservice.com/team.jpg",
            "logo": "https://kandgelectricalservice.com/K&G Logo(1).png",
            "sameAs": [
              "https://www.facebook.com/kandgelectricalservice",
              "https://www.instagram.com/kandgelectricalservice"
            ],
            "knowsAbout": [
              "Electrical Installation",
              "Electrical Repair",
              "Electrical Panels",
              "LED Installation",
              "Tesla Chargers",
              "Smart Home",
              "California Electrical Code"
            ],
            "award": [
              "Licensed Electrician #1041959",
              "20+ Years Experience",
              "24/7 Emergency Service"
            ]
          }
          `}
        </script>
        
        {/* Configuración del idioma */}
        <html lang="es" />
      </Helmet>
      <>
        <Navbar />
        <Header />
        <Hero />
        <Acerca />
        <Galeria />
        <Servicios />
        <PorQueEscogernos />
        <Reviews />
        <Contacto />
        <Footer />
        <WhatsAppButton />
      </>
    </div>
  );
}

export default App;