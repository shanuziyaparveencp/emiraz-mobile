import { useState, useEffect } from 'react';
import { ChevronLeft, Share2, Download, Video, ChevronRight, ArrowUpRight, Edit3 } from 'lucide-react';

// Import custom SVG icons
import BedIcon from '../assets/svg/Detailspage/bed.svg';
import Dhirhams from '../assets/svg/Detailspage/dhirhams.svg';
import Balcony from '../assets/svg/Detailspage/balcony.svg';
import FloorPlan from '../assets/svg/Detailspage/floorplanlayout.svg';
import Mortgage from '../assets/svg/Detailspage/mortgage.svg';
import Recommended from '../assets/svg/Detailspage/recommendedproperties.svg';

import BathIcon from '../assets/svg/Detailspage/bathtub.svg';
import AreaIcon from '../assets/svg/Detailspage/squarefeet.svg';
import PropertyIcon from '../assets/svg/Detailspage/playicon.svg';
import MapIcon from '../assets/svg/Detailspage/Map.svg';
import BuildingIcon from '../assets/svg/Detailspage/amenities.svg';
import LocationIcon from '../assets/svg/Detailspage/areasNearby.svg';
import PaymentIcon from '../assets/svg/Detailspage/paymentplan.svg';
import ShareIcon from '../assets/svg/Detailspage/share.svg';
import Bookmark from '../assets/svg/Detailspage/bookmark2.svg';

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
  description: string;
  propertyInfo: {
    type: string;
    furnishing: string;
    addedOn: string;
    handoverDate: string;
    completion: string;
    developer: string;
    ownership: string;
    builtUpArea: string;
    totalParkingSpaces: string;
    totalFloors: string;
    totalBuildingArea: string;
    retailCentres: string;
    swimmingPools: string;
    searchId: string;
    projectNo: string;
  };
  mortgage: {
    monthly: number;
    loanPeriod: number;
    downPaymentPercent: number;
    downPayment: number;
    interestRate: number;
  };
  floorPlans: string[];
  areasNearby: string[];
  amenities: string[];
  paymentPlan: {
    downPayment: number;
    onCompletion: number;
    startingPrice: string;
    handover: string;
  };
}

interface DetailPageProps {
  propertyId: string;
  onBack?: () => void;
}

export default function DetailPage({ propertyId, onBack }: DetailPageProps) {
  const [property, setProperty] = useState<Property | null>(null);
    const [properties, setProperties] = useState<Property[]>([]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
  fetch('/data/data.json')
    .then(res => res.json())
    .then(data => {
      setProperties(data.properties); 

      const foundProperty = data.properties.find((p: Property) => p.id === propertyId);
      setProperty(foundProperty || null);
    })
    .catch(err => console.error('Error loading property:', err));
}, [propertyId]);

  if (!property) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }
    const recommendedProperties = properties
    .filter((p) => p.id !== property.id) // exclude current property
    .slice(0, 4);


  const formatPrice = (price: number) => {
    return price.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="relative">
        <div className="relative h-80">
          <img
            src={property.images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50"
            >
              <ChevronLeft size={20} className="text-gray-700" />
            </button>

            <div className="flex items-center gap-2">
               <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50">

              <img src={ShareIcon} alt="share" className="w-[18px] h-[18px]" />
              </button>
              <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50">

              <img src={Bookmark} alt="Bookmark" className="w-[18px] h-[18px]" />
              </button>
            
            </div>
          </div>

          <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-1.5">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentImageIndex
                    ? 'w-6 bg-white'
                    : 'w-1.5 bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-4">
          <p className="text-xs text-gray-500 mb-1">{property.type}</p>
          <h1 className="text-xl font-bold text-gray-900 mb-3">{property.title}</h1>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              <img src={BedIcon} alt="Bed" className="w-[18px] h-[18px]" />
              <span className="text-sm text-gray-600">{property.bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={BathIcon} alt="Bath" className="w-[18px] h-[18px]" />
              <span className="text-sm text-gray-600">{property.bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <img src={AreaIcon} alt="Area" className="w-[18px] h-[18px]" />
              <span className="text-sm text-gray-600">{property.area.toLocaleString()} {property.areaUnit}</span>
            </div>
            <div className="flex items-center gap-1">
                            <img src={AreaIcon} alt="Area" className="w-[18px] h-[18px]" />

              <span className="text-sm text-gray-600">#1707</span>
            </div>
          </div>

       <div className="flex items-center gap-3 mb-6">
  <button className="flex flex-1 items-center justify-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
    <img src={MapIcon} alt="Map" className="w-4 h-4" />
    <span className="text-sm font-medium text-gray-700">Map</span>
  </button>

  <button className="flex flex-1 items-center justify-center gap-2 px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
    <img src={PropertyIcon} alt="Property" className="w-[18px] h-[18px]" />
    <span className="text-sm font-medium text-gray-700">Video</span>
  </button>
</div>


          <div className="mb-6">
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-2xl font-bold text-red-500">
                AED {formatPrice(property.price)}
              </span>
              <span className="text-sm text-gray-500">{property.priceLabel}</span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-3">Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {showFullDescription ? property.description : `${property.description.slice(0, 120)}...`}
            </p>
            <button
              onClick={() => setShowFullDescription(!showFullDescription)}
              className="text-sm font-medium text-red-500 mt-2"
            >
              {showFullDescription ? 'Show Less' : 'Read More'}
            </button>
          </div>

          <div className="border-t border-gray-100 pt-6 mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Property Information</h2>
            <div className="space-y-3">
              {Object.entries(property.propertyInfo).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2">
                  <span className="text-sm text-gray-600 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-sm font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>

         <div className="border-t border-gray-100 pt-6 mb-6">
  {/* Title */}
  <div className="flex items-center gap-2 mb-4">
    <img src={FloorPlan} alt="Floor Plans" className="w-5 h-5" />
    <h2 className="text-base font-bold text-gray-900">
      Floor Plans and Layouts
    </h2>
  </div>

  {/* Floor Plan Cards */}
  <div className="grid grid-cols-2 gap-4 mb-3">
    {property.floorPlans.slice(0, 2).map((plan, index) => (
      <div
        key={index}
        className="rounded-xl border border-gray-200 bg-white p-2"
      >
        <div className="h-40 w-full rounded-lg overflow-hidden">
          <img
            src={plan}
            alt={`Floor plan ${index + 1}`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    ))}
  </div>

  {/* More Button */}
  {property.floorPlans.length > 2 && (
    <button className="w-full py-2 text-sm font-medium text-gray-700 bg-white rounded-lg border border-gray-200">
      +1 More
    </button>
  )}
</div>


          <div className="border-t border-gray-100 pt-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <img src={LocationIcon} alt="Location" className="w-5 h-5" />
              <h2 className="text-base font-bold text-gray-900">Areas Nearby</h2>
            </div>
            <div className="space-y-2">
              {property.areasNearby.map((area, index) => (
                <p key={index} className="text-sm text-gray-600 py-2 border-b border-gray-100 last:border-0">
                  {area}
                </p>
              ))}
            </div>
          </div>

         <div className="border-t border-gray-100 pt-6 mb-6">
  {/* Title */}
  <div className="flex items-center gap-2 mb-4">
    <img src={BuildingIcon} alt="Amenities" className="w-5 h-5" />
    <h2 className="text-base font-bold text-gray-900">Features / Amenities</h2>
  </div>

  {/* Amenity cards */}
  <div className="grid grid-cols-3 gap-3 mb-4">
    {property.amenities.slice(0, 3).map((amenity, index) => (
      <div
        key={index}
        className="flex flex-col items-center justify-center gap-2 py-4 rounded-2xl bg-white border border-gray-200"
      >
        <img src={Balcony} alt="Amenity" className="w-6 h-6" />
        <span className="text-xs text-center text-gray-700 leading-tight">
          {amenity}
        </span>
      </div>
    ))}
  </div>

  {/* View all */}
  {property.amenities.length > 3 && (
    <button className="w-full py-3 text-sm font-medium text-gray-800 bg-white rounded-full border border-gray-200 flex items-center justify-center gap-1">
      <span>View All</span>
      <ArrowUpRight className="w-3 h-3 text-red-500" />
    </button>
  )}
</div>

         {/* Payment Plan */}
<div className="border-t border-gray-100 pt-6 mb-6">
  <div className="flex items-center gap-2 mb-4">
    <img src={PaymentIcon} alt="Payment Plan" className="w-5 h-5" />
    <h2 className="text-base font-bold text-gray-900">Payment Plan</h2>
  </div>

  {/* Progress Bar Section */}
  <div className="mb-4">
    <div className="flex justify-between mb-2">
      <span className="text-sm text-gray-600">Down payment</span>
      <span className="text-sm text-gray-600">On Completion</span>
    </div>

    {/* Figma-style dashed outline pill */}
    <div className="w-full h-8 rounded-full border border-dashed border-gray-300 bg-gray-100 overflow-hidden flex text-xs font-semibold">
      {/* Left Progress */}
      <div
        className="flex items-center justify-center h-full bg-gray-400 text-white"
        style={{ width: `${property.paymentPlan.downPayment}%` }}
      >
        {property.paymentPlan.downPayment}%
      </div>

      {/* Right Percentage */}
      <div className="flex-1 flex items-center justify-end pr-3 text-gray-700">
        {property.paymentPlan.onCompletion}%
      </div>
    </div>
  </div>

  {/* Price & Handover Cards */}
  <div className="grid grid-cols-2 gap-4">
    <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
      <p className="text-xs text-gray-500 mb-1">Starting Price</p>
      <p className="text-sm font-bold text-gray-900">
        {property.paymentPlan.startingPrice}
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white px-4 py-3">
      <p className="text-xs text-gray-500 mb-1">Handover</p>
      <p className="text-sm font-bold text-gray-900">
        {property.paymentPlan.handover}
      </p>
    </div>
  </div>
</div>

{/* Mortgage Section */}
<div className="border-t border-gray-100 pt-6 mb-6">
  {/* Title */}
  <div className="flex items-center gap-2 mb-1">
    <img src={Mortgage} alt="Mortgage" className="w-5 h-5" />
    <h2 className="text-base font-bold text-gray-900">Mortgage</h2>
  </div>

  {/* Subtitle */}
  <p className="text-sm text-gray-600 mb-5">
    Calculate and view the monthly mortgage on this apartment
  </p>

  {/* Card */}
  <div className="p-6 rounded-3xl border border-[#E6E6E6] bg-white">
    
    {/* Monthly EMI Row */}
    <div className="flex items-center justify-center gap-1 mb-6">
      <span className="text-xs font-semibold text-gray-600 leading-none">
        AED
      </span>

      <span className="text-4xl font-bold text-gray-900 leading-none tracking-tight">
        {property.mortgage.monthly.toLocaleString()}
      </span>

      <span className="text-[10px] text-gray-500 leading-none">
        Per Month
      </span>
    </div>

    {/* Details */}
    <div className="space-y-3 text-sm text-gray-800">
      <p className="leading-tight">
        <span className="font-semibold">Loan Period :</span> {property.mortgage.loanPeriod} Years
      </p>

      <p className="leading-tight">
        <span className="font-semibold">Down Payment :</span>{" "}
        ({property.mortgage.downPaymentPercent}%) AED{" "}
        {property.mortgage.downPayment.toLocaleString()}
      </p>

      <p className="leading-tight">
        <span className="font-semibold">Interest Rate :</span>{" "}
        {property.mortgage.interestRate}%
      </p>
    </div>

    {/* Edit Button */}
    <button className="mt-6 w-full flex items-center justify-center gap-1 text-sm font-medium text-[#FF4D4F]">
      <Edit3 className="w-4 h-4" />
      Edit Values
    </button>
</div>

</div>

{/* ⭐ Recommended Properties */}
<div className="border-t border-gray-100 pt-6 mb-6">
  <div className="flex items-center gap-2 mb-4">
    <img src={Recommended} alt="Recommended" className="w-5 h-5" />
    <h2 className="text-lg font-bold text-gray-900">
      Recommended Properties
    </h2>
  </div>

  {/* Horizontal Scroll Section */}
<div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
    {recommendedProperties.map((item) => (
      <div
        key={item.id}
        className="min-w-[260px] rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm"
      >
        {/* Image + Bookmark */}
        <div className="relative w-full h-40 bg-gray-100">
          <img
            src={item.images[0]}
            alt={item.title}
            className="w-full h-full object-cover"
          />
          {/* Bookmark */}
          <button className="absolute right-3 top-3">
            <img src={Bookmark} alt="Save" className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-1">
          <p className="text-xs text-gray-500">{item.type}</p>
          <p className="text-base font-bold text-gray-900">{item.title}</p>

          {/* Location */}
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <img src={LocationIcon} alt="location" className="w-3 h-3" />
            <span className="truncate">{item.location}</span>
          </div>

          {/* Icons Row */}
          <div className="flex items-center gap-4 text-xs mt-2 text-gray-700">
            <div className="flex items-center gap-1">
              <img src={BedIcon} className="w-[14px]" />
              {item.bedrooms}
            </div>
            <div className="flex items-center gap-1">
              <img src={BathIcon} className="w-[14px]" />
              {item.bathrooms}
            </div>
            <div className="flex items-center gap-1">
              <img src={AreaIcon} className="w-[14px]" />
              {item.area} sqft
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-1 mt-3">
            <img src={Dhirhams} alt="currency" className="w-[14px] h-[14px]" />
            <p className="text-red-500 font-semibold">
              {item.price.toLocaleString()}
            </p>
            <span className="text-xs text-gray-500">Onwards</span>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>


{/* Bottom Sticky Enquire Bar */}
<div className="sticky bottom-0 bg-white p-4 border-gray-200 flex items-center justify-between shadow-lg">
  <div className="flex items-center gap-1">
    <img src={Dhirhams} alt="currency" className="w-[16px] h-[16px]" />
    <span className="text-lg font-semibold text-gray-900">
      {property.price.toLocaleString()}
    </span>
    <span className="text-sm text-gray-500">Onwards</span>
  </div>

  <button className="px-6 py-2 bg-black text-white text-sm font-medium rounded-lg">
    Enquire Now
  </button>
</div>

</div>

          
        </div>
        
      </div>
      
  );
}