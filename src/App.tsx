import { useState } from 'react';
import ListingPage from './pages/ListingPage';
import DetailPage from './pages/DetailsPage';

function App() {
  const [currentView, setCurrentView] = useState<'listing' | 'detail'>('listing');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');

  const handlePropertyClick = (id: string) => {
    setSelectedPropertyId(id);
    setCurrentView('detail');
  };

  const handleBackToListing = () => {
    setCurrentView('listing');
    setSelectedPropertyId('');
  };

  return (
    <div className="min-h-screen bg-white max-w-md mx-auto">
      {currentView === 'listing' ? (
        <ListingPage onPropertyClick={handlePropertyClick} />
      ) : (
        <DetailPage propertyId={selectedPropertyId} onBack={handleBackToListing} />
      )}
    </div>
  );
}

export default App;
