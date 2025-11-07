// src/components/SEO.js
import React from "react";
import { Helmet } from "react-helmet-async";

const SEO = ({ title, description, keywords, image, url }) => {
  const defaultTitle = "V-Mart";
  const defaultDescription =
    "Shop the latest and best deals at V-Mart — discover top products, exclusive offers, and fast delivery.";
  const defaultKeywords = "online store, eCommerce, shop, buy, products, deals";
  const defaultImage = "/logo192.png";
  const defaultUrl = "http://localhost:3000//";

  return (
    <Helmet>
      <title>{title ? `${title} | V-Mart` : defaultTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      <meta name="keywords" content={keywords || defaultKeywords} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title || defaultTitle} />
      <meta
        property="og:description"
        content={description || defaultDescription}
      />
      <meta property="og:image" content={image || defaultImage} />
      <meta property="og:url" content={url || defaultUrl} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title || defaultTitle} />
      <meta
        name="twitter:description"
        content={description || defaultDescription}
      />
      <meta name="twitter:image" content={image || defaultImage} />

      <link rel="canonical" href={url || defaultUrl} />
    </Helmet>
  );
};

export default SEO;
