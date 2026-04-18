import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Search, 
  Heart, 
  Home, 
  Compass, 
  User, 
  ChevronLeft, 
  CheckCircle2, 
  Circle,
  Star,
  Map,
  Filter,
  Menu,
  Route,
  BedDouble,
  Sparkles,
  Info
} from 'lucide-react';

// --- Global Styles ---
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

  body {
    font-family: 'Poppins', sans-serif;
    background-color: #f8fafc;
    margin: 0;
    -webkit-font-smoothing: antialiased;
  }

  .animate-pan {
    animation: pan-bg 25s ease-in-out infinite alternate;
  }

  @keyframes pan-bg {
    0% { transform: scale(1.1) translate(0, 0); }
    100% { transform: scale(1.25) translate(-3%, -3%); }
  }

  .animate-float {
    animation: float 4s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(1deg); }
  }
    
  .animate-pulse-glow {
    animation: pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  @keyframes pulse-glow {
    0%, 100% { opacity: 1; box-shadow: 0 0 15px 0px rgba(14, 165, 233, 0.5); }
    50% { opacity: .8; box-shadow: 0 0 25px 5px rgba(251, 146, 60, 0.5); }
  }

  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;

// --- Mock Data ---
const DESTINATIONS = [
  { 
    id: 1, 
    name: 'Goa', 
    type: 'Beach', 
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.8, 
    reviews: 1240,
    price: '₹12,000',
    description: 'Famous for its pristine beaches, vibrant nightlife, and Portuguese heritage. Experience the perfect blend of relaxation and adventure in this coastal paradise.',
    places: [
      { name: 'Baga Beach', image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=500&auto=format&fit=crop', description: 'A lively beach known for water sports, beach shacks, and a bustling nightlife.' },
      { name: 'Fort Aguada', image: 'https://images.unsplash.com/photo-1587922546307-776227941871?q=80&w=500&auto=format&fit=crop', description: 'A well-preserved 17th-century Portuguese fort standing on Sinquerim Beach.' }
    ]
  },
  { 
    id: 2, 
    name: 'Kashmir', 
    type: 'Mountain', 
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d6527620?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.9, 
    reviews: 2100,
    price: '₹25,000',
    description: 'Often referred to as "Paradise on Earth", Kashmir offers breathtaking alpine scenery, serene lakes, and snow-capped peaks that will leave you spellbound.',
    places: [
      { name: 'Dal Lake', image: 'https://images.unsplash.com/photo-1595815771614-ade9d6527620?q=80&w=500&auto=format&fit=crop', description: 'The jewel in the crown of Kashmir, famous for its wooden houseboats and shikara rides.' },
      { name: 'Gulmarg Gondola', image: 'https://images.unsplash.com/photo-1605649487212-4d4b55ebddab?q=80&w=500&auto=format&fit=crop', description: 'One of the highest cable cars in the world, offering sweeping views of snow-capped peaks.' }
    ]
  },
  { 
    id: 3, 
    name: 'Jaipur', 
    type: 'City', 
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.7, 
    reviews: 3420,
    price: '₹15,000',
    description: 'The Pink City of India. Dive into royal history, magnificent palaces, colorful bazaars, and rich Rajasthani culture.',
    places: [
      { name: 'Hawa Mahal', image: 'https://images.unsplash.com/photo-1599661559885-3bc679d63c46?q=80&w=500&auto=format&fit=crop', description: 'The Palace of Winds, a stunning pink sandstone structure with intricate latticework.' },
      { name: 'Amber Fort', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=500&auto=format&fit=crop', description: 'A majestic hill fort offering elephant rides, courtyards, and grand architecture.' }
    ]
  },
  {
    id: 7, 
    name: 'Rajasthan', 
    type: 'Culture', 
    image: 'https://images.unsplash.com/photo-1615836245337-f589b1424ca6?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.8, 
    reviews: 5200,
    price: '₹22,000',
    description: 'Land of Kings. Explore vast deserts, majestic forts, grand palaces, and incredibly vibrant culture that tells stories of the past.',
    places: [
      { name: 'Udaipur City Palace', image: 'https://images.unsplash.com/photo-1615836245337-f589b1424ca6?q=80&w=500&auto=format&fit=crop', description: 'A monumental complex of palaces overlooking Lake Pichola.' },
      { name: 'Thar Desert', image: 'https://images.unsplash.com/photo-1534140026227-f039bb30b832?q=80&w=500&auto=format&fit=crop', description: 'Experience camel safaris, sand dunes, and magical desert camps under the stars.' }
    ]
  },
  {
    id: 8, 
    name: 'Bhopal', 
    type: 'City', 
    image: 'https://images.unsplash.com/photo-1598463872935-7c9802058b76?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.5, 
    reviews: 1120,
    price: '₹8,000',
    description: 'The City of Lakes. Discover a beautiful blend of rich history, striking architecture, and scenic natural beauty.',
    places: [
      { name: 'Taj-ul-Masjid', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=500&auto=format&fit=crop', description: 'One of the largest mosques in Asia, featuring striking pink facades and majestic architecture.' },
      { name: 'Van Vihar National Park', image: 'https://images.unsplash.com/photo-1565520651265-1148c3b277f4?q=80&w=500&auto=format&fit=crop', description: 'A sprawling national park offering a drive-through experience to see wildlife in natural habitats.' },
      { name: 'Birla Museum', image: 'https://images.unsplash.com/photo-1667035650172-520f92271c6d?q=80&w=500&auto=format&fit=crop', description: 'Showcases rich historical artifacts, sculptures, and ancient tools from Madhya Pradesh.' },
      { name: 'Upper Lake View', image: 'https://images.unsplash.com/photo-1621360841013-c76831f148cb?q=80&w=500&auto=format&fit=crop', description: 'Also known as Bhojtal, the oldest artificial lake in India offering stunning sunset boat rides.' }
    ]
  },
  { 
    id: 4, 
    name: 'Kerala', 
    type: 'Nature', 
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.9, 
    reviews: 1850,
    price: '₹18,000',
    description: 'God\'s own country. Navigate through tranquil backwaters on a houseboat, explore lush tea gardens, and relax on palm-fringed shores.',
    places: [
      { name: 'Alleppey Backwaters', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=500&auto=format&fit=crop', description: 'Famous for its serene houseboat cruises through a network of tranquil canals.' },
      { name: 'Munnar Tea Gardens', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=500&auto=format&fit=crop', description: 'Endless rolling hills covered with lush green tea plantations.' }
    ]
  },
  { 
    id: 5, 
    name: 'Ladakh', 
    type: 'Mountain', 
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.8, 
    reviews: 980,
    price: '₹30,000',
    description: 'The land of high passes. A rugged, majestic landscape featuring crystal clear lakes, ancient monasteries, and thrilling mountain roads.',
    places: [
      { name: 'Pangong Lake', image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=500&auto=format&fit=crop', description: 'A breathtaking high-altitude lake that dramatically changes colors throughout the day.' },
      { name: 'Nubra Valley', image: 'https://images.unsplash.com/photo-1623145452623-64983226db97?q=80&w=500&auto=format&fit=crop', description: 'A cold desert with double-humped camels and surreal landscapes.' }
    ]
  },
  { 
    id: 6, 
    name: 'Varanasi', 
    type: 'Culture', 
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=1000&auto=format&fit=crop', 
    rating: 4.6, 
    reviews: 4500,
    price: '₹10,000',
    description: 'The spiritual capital of India. Witness mesmerizing Ganga Aartis, take boat rides at dawn, and lose yourself in the ancient, winding alleys.',
    places: [
      { name: 'Dashashwamedh Ghat', image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=500&auto=format&fit=crop', description: 'The main and most spectacular ghat, famous for the daily evening Ganga Aarti.' },
      { name: 'Kashi Vishwanath Temple', image: 'https://images.unsplash.com/photo-1624806584282-e30018b1ed09?q=80&w=500&auto=format&fit=crop', description: 'One of the most famous Hindu temples dedicated to Lord Shiva.' }
    ]
  }
];

// --- Components ---

export default function App() {
  const [currentView, setCurrentView] = useState('landing'); 
  const [selectedDest, setSelectedDest] = useState(null);
  const [visitedIds, setVisitedIds] = useState([]);
  const [visitedPlaceIds, setVisitedPlaceIds] = useState([]);

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = customStyles;
    document.head.appendChild(styleSheet);
    return () => styleSheet.remove();
  }, []);

  const navigate = (view, data = null) => {
    if (data) setSelectedDest(data);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleVisited = (id) => {
    setVisitedIds(prev => 
      prev.includes(id) ? prev.filter(vId => vId !== id) : [...prev, id]
    );
  };

  const toggleVisitedPlace = (placeId) => {
    setVisitedPlaceIds(prev => 
      prev.includes(placeId) ? prev.filter(id => id !== placeId) : [...prev, placeId]
    );
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-sky-200">
      {currentView === 'landing' && <LandingPage onEnter={() => navigate('home')} />}
      
      {currentView !== 'landing' && (
        <div className="w-full relative min-h-screen bg-slate-50 overflow-x-hidden pb-20 md:pb-0">
          {currentView === 'home' && (
            <HomePage 
              onNavigate={navigate} 
              visitedIds={visitedIds} 
            />
          )}
          {currentView === 'detail' && selectedDest && (
            <DetailPage 
              dest={selectedDest} 
              onBack={() => navigate('home')} 
              isVisited={visitedIds.includes(selectedDest.id)}
              onToggleVisited={() => toggleVisited(selectedDest.id)}
              visitedPlaceIds={visitedPlaceIds}
              onToggleVisitedPlace={toggleVisitedPlace}
            />
          )}
          {currentView === 'visited' && (
            <VisitedPage 
              visitedIds={visitedIds} 
              visitedPlaceIds={visitedPlaceIds}
              onNavigate={navigate} 
              onToggleVisited={toggleVisited}
            />
          )}

          {/* Bottom Navigation (Hidden on desktop as we use Navbar there) */}
          {currentView !== 'detail' && (
            <BottomNav currentView={currentView} onNavigate={navigate} />
          )}
        </div>
      )}
    </div>
  );
}

// --- 1. Landing Page ---
function LandingPage({ onEnter }) {
  const bgImages = [...DESTINATIONS, ...DESTINATIONS].slice(0, 12); 

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900 flex items-center justify-center">
      <div className="absolute inset-[-10%] w-[120%] h-[120%] z-0 pointer-events-none animate-pan">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 h-full w-full opacity-60">
          {bgImages.map((dest, i) => (
            <div key={i} className="relative w-full h-full overflow-hidden rounded-xl">
              <img 
                src={dest.image} 
                alt="bg-tile" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/30 via-black/50 to-black/80 backdrop-blur-[2px]"></div>

      <div className="relative z-20 flex flex-col items-center text-center px-6">
        <div className="animate-float mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Compass className="w-10 h-10 text-orange-400" />
            <span className="text-sky-400 font-semibold tracking-widest uppercase text-sm">Explore India</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Tour <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-orange-400">Hotspot</span>
          </h1>
          <p className="mt-4 text-slate-200 text-lg md:text-xl font-light max-w-md mx-auto">
            Discover breathtaking destinations and create unforgettable memories.
          </p>
        </div>

        <button 
          onClick={onEnter}
          className="mt-6 animate-pulse-glow group relative px-8 py-4 bg-gradient-to-r from-sky-500 to-orange-400 rounded-full overflow-hidden shadow-xl hover:shadow-sky-500/50 transition-all duration-300 transform hover:-translate-y-1"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
          <span className="relative flex items-center gap-2 text-white font-bold text-lg tracking-wide">
            Travel Mode On
            <MapPin className="w-5 h-5 group-hover:animate-bounce" />
          </span>
        </button>
      </div>
    </div>
  );
}

// --- 2. Home Page ---
function HomePage({ onNavigate, visitedIds }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDestinations = DESTINATIONS.filter(dest => {
    return dest.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           dest.description.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-50 w-full animate-in fade-in duration-500">
      
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm px-4 md:px-8 py-3 flex items-center justify-between gap-4 transition-all">
        
        {/* Left: Minimal Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-sky-400 to-sky-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md">
            TH
          </div>
          <span className="hidden sm:block font-extrabold text-xl md:text-2xl text-slate-800 tracking-tight">
            Tour <span className="text-sky-500">Hotspot</span>
          </span>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-2xl relative mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search destinations (e.g. Bhopal)..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-100/80 py-2.5 md:py-3 pl-11 pr-4 rounded-full text-slate-700 outline-none focus:ring-2 focus:ring-sky-200 transition-all text-sm md:text-base border border-transparent focus:border-sky-100"
          />
        </div>

        {/* Right: Menu Icon */}
        <div className="flex items-center gap-2">
          <button className="hidden md:flex p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative group">
             <Heart className="w-6 h-6" />
             <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-orange-400 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
            <Menu className="w-6 h-6 md:w-7 md:h-7" />
          </button>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-24 md:pb-12">
        <div className="flex justify-between items-end mb-6">
          <div>
             <p className="text-sm md:text-base text-slate-500 font-medium">Explore India</p>
             <h3 className="text-2xl md:text-3xl font-bold text-slate-800">Popular Destinations <span className="text-sky-500">🌍</span></h3>
          </div>
          <span className="hidden md:block text-sky-500 text-sm font-bold hover:underline cursor-pointer">See all</span>
        </div>

        {/* Responsive Grid: 2 cols on mobile, 3-4 on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map((dest) => (
              <DestinationGridCard 
                key={dest.id} 
                dest={dest} 
                onClick={() => onNavigate('detail', dest)} 
                isVisited={visitedIds.includes(dest.id)}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-slate-400">
              <Compass className="w-16 h-16 mx-auto mb-4 opacity-20" />
              <p className="text-lg font-medium text-slate-500">No destinations found matching "{searchQuery}".</p>
            </div>
          )}
        </div>

        {/* Future Feature: Recommendations Module */}
        {!searchQuery && <RecommendationsSection onNavigate={onNavigate} />}
      </main>
    </div>
  );
}

// --- Modular Components for Home ---
function RecommendationsSection({ onNavigate }) {
  // Simple algorithm: suggest top rated places not currently in view
  const recommendations = DESTINATIONS.filter(d => d.rating >= 4.8).slice(0, 2);
  
  return (
    <div className="mt-12 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-orange-400" />
        <h3 className="text-xl md:text-2xl font-bold text-slate-800">Curated For You</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map(dest => (
          <div 
            key={dest.id}
            onClick={() => onNavigate('detail', dest)}
            className="flex items-center gap-4 bg-gradient-to-r from-sky-50 to-white p-3 rounded-2xl border border-sky-100 cursor-pointer hover:shadow-md transition-all"
          >
            <img src={dest.image} alt={dest.name} className="w-16 h-16 rounded-xl object-cover" />
            <div>
              <h4 className="font-bold text-slate-800">{dest.name}</h4>
              <p className="text-xs text-slate-500 line-clamp-1">{dest.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DestinationGridCard({ dest, onClick, isVisited }) {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-2xl md:rounded-3xl p-3 shadow-sm border border-slate-100 flex flex-col cursor-pointer hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="relative w-full aspect-square md:aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden mb-3">
        <img 
          src={dest.image} 
          alt={dest.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {isVisited && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-sm">
            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-green-500" />
          </div>
        )}
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
          <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-orange-400 text-orange-400" />
          <span className="text-xs font-bold text-slate-700">{dest.rating}</span>
        </div>
      </div>
      
      <div className="flex flex-col flex-1 px-1">
        <h4 className="font-bold text-base md:text-lg text-slate-800 leading-tight mb-1 truncate">{dest.name}</h4>
        <div className="flex items-center gap-1 text-slate-500 text-xs md:text-sm font-medium mb-3">
          <MapPin className="w-3 h-3 md:w-3.5 md:h-3.5" />
          {dest.type}
        </div>
        
        <div className="mt-auto pt-2 flex justify-between items-center border-t border-slate-50">
          <p className="text-sky-600 font-bold text-sm md:text-base">{dest.price} <span className="text-[10px] md:text-xs font-normal text-slate-400">/person</span></p>
        </div>
      </div>
    </div>
  );
}


// --- 3. Destination Detail Page (Modularized Architecture) ---
function DetailPage({ dest, onBack, isVisited, onToggleVisited, visitedPlaceIds, onToggleVisitedPlace }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Info },
    { id: 'places', label: 'Places', icon: MapPin },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'route', label: 'Route Plan', icon: Route },
    { id: 'hotels', label: 'Hotels', icon: BedDouble },
  ];

  return (
    <div className="min-h-screen bg-white w-full animate-in slide-in-from-right duration-300 pb-32">
      <div className="max-w-4xl mx-auto relative shadow-2xl bg-white min-h-screen pb-12">
        {/* Hero Image Section */}
        <div className="relative w-full h-[45vh] md:h-[60vh]">
          <img 
            src={dest.image} 
            alt={dest.name} 
            className="w-full h-full object-cover"
          />
          
          {/* Top Nav Overlay */}
          <div className="absolute top-0 inset-x-0 p-6 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
            <button 
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="relative -mt-10 bg-white rounded-t-[40px] px-6 md:px-10 pt-8 pb-10 min-h-[50vh]">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2">{dest.name}</h1>
              <div className="flex items-center gap-2 text-slate-500 font-medium md:text-lg">
                <MapPin className="w-4 h-4 md:w-5 md:h-5 text-sky-500" />
                <span>India</span>
                <span className="mx-1">•</span>
                <span className="text-orange-400 font-semibold">{dest.type}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 md:w-6 md:h-6 fill-orange-400 text-orange-400" />
                <span className="font-bold text-lg md:text-xl">{dest.rating}</span>
              </div>
              <span className="text-xs md:text-sm text-slate-400 mt-1">({dest.reviews} reviews)</span>
            </div>
          </div>

          {/* Modular Tabs Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-3 mb-6 border-b border-slate-100">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    isActive 
                      ? 'bg-slate-800 text-white shadow-md' 
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content Routing */}
          <div className="animate-in fade-in duration-300">
            {activeTab === 'overview' && (
              <TabOverview 
                dest={dest} 
                isVisited={isVisited} 
                onToggleVisited={onToggleVisited} 
              />
            )}
            {activeTab === 'places' && (
              <TabPlaces 
                dest={dest} 
                visitedPlaceIds={visitedPlaceIds} 
                onToggleVisitedPlace={onToggleVisitedPlace} 
              />
            )}
            {activeTab === 'map' && <TabMap />}
            {activeTab === 'route' && <TabRoute />}
            {activeTab === 'hotels' && <TabHotels />}
          </div>
        </div>

        {/* Fixed Bottom Action Bar */}
        <div className="fixed bottom-0 left-0 right-0 md:absolute md:bottom-0 bg-white p-4 pb-6 border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] flex justify-between items-center z-50">
          <div className="md:px-8">
            <p className="text-xs md:text-sm text-slate-500 font-medium">Total Price</p>
            <p className="text-2xl md:text-3xl font-black text-sky-500">{dest.price}</p>
          </div>
          <button className="bg-slate-800 text-white px-8 py-4 md:py-4 md:px-12 rounded-2xl font-bold hover:bg-slate-900 shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-1 md:mr-8">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Detail Page Tab Components ---

function TabOverview({ dest, isVisited, onToggleVisited }) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3">About</h3>
        <p className="text-slate-500 leading-relaxed font-medium text-sm md:text-base">
          {dest.description}
        </p>
      </div>

      <div 
        onClick={onToggleVisited}
        className={`p-4 rounded-2xl flex items-center justify-between cursor-pointer transition-all duration-300 border ${
          isVisited 
            ? 'bg-green-50 border-green-200 shadow-sm' 
            : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 md:p-3 rounded-xl ${isVisited ? 'bg-green-100 text-green-600' : 'bg-slate-200 text-slate-400'}`}>
            <Map className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <div>
            <p className={`font-bold md:text-lg ${isVisited ? 'text-green-700' : 'text-slate-700'}`}>
              {isVisited ? 'City Visited' : 'Mark City as Visited'}
            </p>
            <p className="text-xs md:text-sm text-slate-500">Add to your travel diary</p>
          </div>
        </div>
        {isVisited ? (
          <CheckCircle2 className="w-7 h-7 md:w-8 md:h-8 text-green-500 animate-in zoom-in duration-300" />
        ) : (
          <Circle className="w-7 h-7 md:w-8 md:h-8 text-slate-300" />
        )}
      </div>
    </div>
  );
}

function TabPlaces({ dest, visitedPlaceIds, onToggleVisitedPlace }) {
  if (!dest.places || dest.places.length === 0) {
    return <p className="text-slate-500 text-center py-10">No specific places listed yet.</p>;
  }

  const destVisitedPlacesCount = dest.places.filter(p => visitedPlaceIds.includes(`${dest.id}-${p.name}`)).length;

  return (
    <div>
      <div className="flex justify-between items-end mb-5">
        <h3 className="text-xl font-bold text-slate-800">Must Visit Spots</h3>
        <div className="text-sm font-semibold text-sky-600 bg-sky-50 px-3 py-1.5 rounded-full border border-sky-100 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          Visited: {destVisitedPlacesCount}/{dest.places.length}
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {dest.places.map((place, idx) => {
          const placeId = `${dest.id}-${place.name}`;
          const isPlaceVisited = visitedPlaceIds.includes(placeId);
          
          return (
            <div key={idx} className={`flex gap-4 p-3 rounded-2xl border transition-all duration-300 ${isPlaceVisited ? 'bg-slate-50/80 border-slate-200 shadow-none opacity-75 grayscale-[20%]' : 'bg-white border-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-lg hover:-translate-y-1'}`}>
              <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-xl">
                <img 
                  src={place.image} 
                  alt={place.name} 
                  className={`w-full h-full object-cover transition-transform duration-500 ${isPlaceVisited ? '' : 'hover:scale-110'}`} 
                />
                {isPlaceVisited && (
                  <div className="absolute top-1.5 right-1.5 bg-green-500/90 backdrop-blur-sm p-1 rounded-full shadow-sm animate-in zoom-in duration-300">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="flex flex-col justify-center py-1 pr-2 flex-1">
                <h4 className="font-bold text-slate-800 text-sm md:text-base mb-1">{place.name}</h4>
                <p className="text-xs md:text-sm text-slate-500 line-clamp-2 md:line-clamp-3 leading-relaxed mb-2">
                  {place.description}
                </p>
                <label className="flex items-center gap-2 mt-auto cursor-pointer w-max group">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      checked={isPlaceVisited}
                      onChange={() => onToggleVisitedPlace(placeId)}
                      className="peer sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isPlaceVisited ? 'bg-green-500 border-green-500' : 'border-slate-300 group-hover:border-sky-400'}`}>
                      <CheckCircle2 className={`w-3.5 h-3.5 text-white transition-transform duration-300 ${isPlaceVisited ? 'scale-100' : 'scale-0'}`} strokeWidth={3} />
                    </div>
                  </div>
                  <span className={`text-xs font-bold transition-colors ${isPlaceVisited ? 'text-green-600' : 'text-slate-500 group-hover:text-slate-700'}`}>
                    {isPlaceVisited ? 'Visited' : 'Mark as Visited'}
                  </span>
                </label>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- Future Feature Placeholders ---

function TabMap() {
  return (
    <div className="bg-slate-100 rounded-2xl h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 text-center p-6">
      <Map className="w-12 h-12 text-slate-400 mb-3" />
      <h4 className="font-bold text-slate-700 mb-1">Google Maps Integration</h4>
      <p className="text-sm text-slate-500">Interactive maps feature coming soon in v2.0.</p>
    </div>
  );
}

function TabRoute() {
  return (
    <div className="bg-slate-100 rounded-2xl h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 text-center p-6">
      <Route className="w-12 h-12 text-slate-400 mb-3" />
      <h4 className="font-bold text-slate-700 mb-1">Travel Route Planner</h4>
      <p className="text-sm text-slate-500">Sequence optimizer and itinerary builder coming soon.</p>
    </div>
  );
}

function TabHotels() {
  return (
    <div className="bg-slate-100 rounded-2xl h-64 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 text-center p-6">
      <BedDouble className="w-12 h-12 text-slate-400 mb-3" />
      <h4 className="font-bold text-slate-700 mb-1">Nearby Budget Hotels</h4>
      <p className="text-sm text-slate-500">Live hotel booking and recommendations dropping soon.</p>
    </div>
  );
}

// --- 4. Visited Places Page ---
function VisitedPage({ visitedIds, visitedPlaceIds, onNavigate, onToggleVisited }) {
  const visitedDestinations = DESTINATIONS.filter(d => visitedIds.includes(d.id));

  return (
    <div className="min-h-screen bg-slate-50 w-full px-6 pt-12 pb-24 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800">My Travel Diary</h2>
            <p className="text-slate-500 mt-1 md:mt-2 font-medium">
              {visitedDestinations.length} Cities • {visitedPlaceIds.length} Places Conquered
            </p>
          </div>
          <button 
             onClick={() => onNavigate('home')}
             className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors"
          >
             Back Home
          </button>
        </div>

        {visitedDestinations.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {visitedDestinations.map(dest => (
              <div key={dest.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 relative group">
                <div className="h-32 md:h-40 w-full relative">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <button 
                    onClick={() => onToggleVisited(dest.id)}
                    className="absolute top-2 right-2 p-1.5 bg-white/90 backdrop-blur-sm rounded-full"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </button>
                </div>
                <div className="p-3 text-center">
                  <h4 className="font-bold text-slate-800 truncate">{dest.name}</h4>
                  <p className="text-xs text-slate-500">{dest.type}</p>
                  <button 
                    onClick={() => onNavigate('detail', dest)}
                    className="mt-3 w-full py-2 bg-sky-50 text-sky-600 rounded-xl text-xs font-bold hover:bg-sky-100 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 text-center">
            <div className="w-24 h-24 bg-sky-50 rounded-full flex items-center justify-center mb-6">
              <Map className="w-10 h-10 text-sky-300" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">No places visited yet</h3>
            <p className="text-slate-500 max-w-[300px] mx-auto text-sm md:text-base">
              Start exploring and mark destinations as visited to build your travel diary.
            </p>
            <button 
              onClick={() => onNavigate('home')}
              className="mt-8 px-6 py-3 bg-sky-500 text-white rounded-full font-bold shadow-lg shadow-sky-500/30"
            >
              Start Exploring
            </button>
          </div>
        )}
      </div>
    </div>
  );
}


// --- Bottom Navigation (Mobile Only) ---
function BottomNav({ currentView, onNavigate }) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'visited', icon: Map, label: 'Diary' },
    { id: 'favorites', icon: Heart, label: 'Saved' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-slate-100 px-6 py-4 pb-6 flex justify-between items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => {
              if(item.id === 'home' || item.id === 'visited') onNavigate(item.id);
            }}
            className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${
              isActive ? 'text-sky-500 scale-110' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <div className={`relative ${isActive ? 'bg-sky-50 p-2 rounded-xl' : 'p-2'}`}>
              <Icon className={isActive ? "fill-sky-100" : ""} size={22} strokeWidth={isActive ? 2.5 : 2} />
              {isActive && <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-sky-500 rounded-full"></div>}
            </div>
            <span className={`text-[10px] font-bold ${isActive ? 'opacity-100' : 'opacity-0 h-0'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}