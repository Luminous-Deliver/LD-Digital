interface ProductSchemaProps {
  name: string;
  description: string;
  image?: string;
  brand?: string;
  offers: {
    price: number;
    priceCurrency?: string;
    availability?: string;
    priceValidUntil?: string;
    url?: string;
  }[];
  category?: string;
}

export const ProductSchema = ({
  name,
  description,
  image,
  brand = "L&D Digital",
  offers,
  category,
}: ProductSchemaProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    ...(image && { image }),
    brand: {
      "@type": "Brand",
      name: brand,
    },
    ...(category && { category }),
    offers: offers.map((offer) => ({
      "@type": "Offer",
      price: offer.price,
      priceCurrency: offer.priceCurrency || "GBP",
      availability: offer.availability || "https://schema.org/InStock",
      ...(offer.priceValidUntil && { priceValidUntil: offer.priceValidUntil }),
      ...(offer.url && { url: offer.url }),
      seller: {
        "@type": "Organization",
        name: "L&D Digital",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
