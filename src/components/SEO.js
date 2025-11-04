import React from "react";
import { Helmet } from "react-helmet";

const SEO = () => {
  return (
    <Helmet>
      {/* 🌐 Basic Meta Tags */}
      <title>Ajay Singh | Full Stack Developer Portfolio</title>
      <meta
        name="description"
        content="I'm Ajay Singh, a passionate Full Stack Developer skilled in Java, Spring Boot, React, and modern web technologies. Explore my projects, education, and experience."
      />
      <meta name="keywords" content="Ajay Singh, Full Stack Developer, Java, React, Spring Boot, Portfolio" />
      <meta name="author" content="Ajay Singh" />

      {/* 📱 Mobile Responsive Meta */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />

      {/* 🖼️ Open Graph (Facebook / LinkedIn) */}
      <meta property="og:title" content="Ajay Singh | Full Stack Developer" />
      <meta
        property="og:description"
        content="Explore my professional portfolio showcasing projects, skills, and achievements in full-stack development."
      />
      <meta property="og:image" content="%PUBLIC_URL%/og-image.jpg" />
      <meta property="og:url" content="https://ajaysinghportfolio.com" />
      <meta property="og:type" content="website" />

      {/* 🐦 Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Ajay Singh | Full Stack Developer" />
      <meta
        name="twitter:description"
        content="Professional portfolio of Ajay Singh — Full Stack Developer skilled in React, Java, and Spring Boot."
      />
      <meta name="twitter:image" content="%PUBLIC_URL%/og-image.jpg" />

      {/* 💙 Favicon */}
      <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
    </Helmet>
  );
};

export default SEO;
