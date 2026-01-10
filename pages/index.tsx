import axios from "axios";
import { useEffect, useState } from "react";
import PropertyCard from "@/components/layout/PropertyCard";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  image: string;
}

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await axios.get("/api/properties");
        setProperties(response.data);
      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}




// import React from "react";
// import PropertyCard from "@/components/layout/PropertyCard";
// import { PROPERTYLISTINGSAMPLE } from "@/constants";

// const Home: React.FC = () => {
//   return (
//     <div className="max-w-7xl mx-auto p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
//       {PROPERTYLISTINGSAMPLE.map((property, index) => (
//         <PropertyCard key={index} property={property} />
//       ))}
//     </div>
//   );
// };

// export default Home;   



// How your pages and components work together

// pages/index.tsx

// Your home page

// Uses PROPERTYLISTINGSAMPLE to display a list of properties

// Renders <PropertyCard /> for each property

// components/layout/Layout.tsx

// Wraps every page with Header + Footer

// children is the content of the page

// components/layout/Header.tsx & Footer.tsx

// Just the top and bottom UI

// components/layout/PropertyCard.tsx

// Shows single property info (image, name, price, rating)

// constants/index.ts

// Provides mock property data with proper image paths

// interfaces/index.ts

// Provides TypeScript type definitions for your data
