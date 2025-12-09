import { useState, useEffect } from 'react';
import { Building2, Home, Building, Store, ChevronRight } from 'lucide-react';
import Header from '../Components/Header';
import SearchBar from '../Components/SearchBar';
import CategoryButton from '../Components/CategoryButton';
import PropertyCard from '../Components/PropertyCard';
// ListingPage.tsx (top)
import apartmentSvg from "../assets/svg/apartment.svg";
import villaSvg from "../assets/svg/villa.svg";
import townhouseSvg from "../assets/svg/architecture-and-city.svg";
import penthouseSvg from '../assets/svg/penthouse.svg';

interface Property {
  id: string;
  title: string;
  type: string;
  price: number;
  currency: string;
  priceLabel: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  areaUnit: string;
  images: string[];
  imageCount: number;
}

interface ListingPageProps {
  onPropertyClick?: (id: string) => void;
}

export default function ListingPage({ onPropertyClick }: ListingPageProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Apartment');

  useEffect(() => {
    fetch('/data/data.json')
      .then(res => res.json())
      .then(data => setProperties(data.properties))
      .catch(err => console.error('Error loading properties:', err));
  }, []);
const categories = [
  { svg: apartmentSvg, label: 'Apartment' },
  { svg: villaSvg, label: 'Villa' },
  { svg: townhouseSvg, label: 'Townhouse' },
  { svg: penthouseSvg, label: 'Penthouse' },
];

  const filterButtons = [
    { label: 'New Projects', link: '#' },
    { label: 'Residential', link: '#' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        onFilterClick={() => console.log('Filter clicked')}
      />

      <div className="bg-white rounded-3xl mx-4 p-6 shadow-sm border border-gray-100 mb-4">
        <div className="flex gap-4 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {categories.map(c => (
  <CategoryButton
    key={c.label}
    svgSrc={c.svg}
    label={c.label}
    active={activeCategory === c.label}
    onClick={() => setActiveCategory(c.label)}
  />
))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {filterButtons.map((button) => (
            <button
              key={button.label}
              className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 px-4 py-3 rounded-xl transition-colors"
            >
              <span className="text-sm font-medium text-gray-700">{button.label}</span>
              <ChevronRight size={18} className="text-gray-400" />
            </button>
          ))}
        </div>
      </div>

      <div className="pb-6">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            id={property.id}
            title={property.title}
            type={property.type}
            price={property.price}
            currency={property.currency}
            priceLabel={property.priceLabel}
            location={property.location}
            bedrooms={property.bedrooms}
            bathrooms={property.bathrooms}
            area={property.area}
            areaUnit={property.areaUnit}
            image={property.images[0]}
            imageCount={property.imageCount}
            onCardClick={onPropertyClick}
          />
        ))}
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
