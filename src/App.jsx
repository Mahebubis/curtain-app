// import React, { useState, useEffect } from 'react';
// import { X, Settings, Save, Download, Sun, Moon, Maximize2, Play, Pause, RotateCcw } from 'lucide-react';

// // Static curtain data with different styles
// const CURTAIN_SAMPLES = [
//   {
//     id: 1,
//     name: 'Classic White Sheer',
//     type: 'Sheer',
//     color: '#F8F8F8',
//     pattern: 'solid',
//     price: 45,
//     image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=1200',
//     opacity: 0.7
//   },
//   {
//     id: 2,
//     name: 'Elegant Beige Linen',
//     type: 'Linen',
//     color: '#E8DCC8',
//     pattern: 'textured',
//     price: 65,
//     image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=1200',
//     opacity: 0.9
//   },
//   {
//     id: 3,
//     name: 'Royal Blue Velvet',
//     type: 'Velvet',
//     color: '#2C3E7A',
//     pattern: 'solid',
//     price: 95,
//     image: 'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=800&h=1200',
//     opacity: 1
//   },
//   {
//     id: 4,
//     name: 'Modern Gray Blackout',
//     type: 'Blackout',
//     color: '#6B7280',
//     pattern: 'solid',
//     price: 75,
//     image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&h=1200',
//     opacity: 1
//   },
//   {
//     id: 5,
//     name: 'Floral Pattern Cream',
//     type: 'Printed',
//     color: '#FFF8DC',
//     pattern: 'floral',
//     price: 55,
//     image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=1200',
//     opacity: 0.85
//   },
//   {
//     id: 6,
//     name: 'Sage Green Cotton',
//     type: 'Cotton',
//     color: '#B2C9AB',
//     pattern: 'solid',
//     price: 50,
//     image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=1200',
//     opacity: 0.9
//   },
//   {
//     id: 7,
//     name: 'Burgundy Silk',
//     type: 'Silk',
//     color: '#800020',
//     pattern: 'solid',
//     price: 125,
//     image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&h=1200',
//     opacity: 0.95
//   },
//   {
//     id: 8,
//     name: 'Geometric Navy',
//     type: 'Printed',
//     color: '#1E3A5F',
//     pattern: 'geometric',
//     price: 70,
//     image: 'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=800&h=1200',
//     opacity: 0.9
//   },
//   {
//     id: 9,
//     name: 'Champagne Satin',
//     type: 'Satin',
//     color: '#F7E7CE',
//     pattern: 'solid',
//     price: 85,
//     image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=1200',
//     opacity: 0.88
//   },
//   {
//     id: 10,
//     name: 'Terracotta Textured',
//     type: 'Textured',
//     color: '#C65D3B',
//     pattern: 'textured',
//     price: 60,
//     image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=1200',
//     opacity: 0.92
//   },
//   {
//     id: 11,
//     name: 'Mint Green Sheer',
//     type: 'Sheer',
//     color: '#98D8C8',
//     pattern: 'solid',
//     price: 48,
//     image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=1200',
//     opacity: 0.65
//   },
//   {
//     id: 12,
//     name: 'Charcoal Linen Blend',
//     type: 'Linen',
//     color: '#36454F',
//     pattern: 'textured',
//     price: 68,
//     image: 'https://images.unsplash.com/photo-1582582621959-48d27397dc69?w=800&h=1200',
//     opacity: 0.93
//   },
//   {
//     id: 13,
//     name: 'Blush Pink Velvet',
//     type: 'Velvet',
//     color: '#F4C2C2',
//     pattern: 'solid',
//     price: 92,
//     image: 'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=800&h=1200',
//     opacity: 0.95
//   },
//   {
//     id: 14,
//     name: 'Striped Taupe',
//     type: 'Printed',
//     color: '#8B7D6B',
//     pattern: 'striped',
//     price: 58,
//     image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=1200',
//     opacity: 0.87
//   },
//   {
//     id: 15,
//     name: 'Ivory Jacquard',
//     type: 'Jacquard',
//     color: '#FFFFF0',
//     pattern: 'jacquard',
//     price: 110,
//     image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&h=1200',
//     opacity: 0.9
//   }
// ];

// // Background room images
// const BACKGROUNDS = [
//   {
//     id: 1,
//     name: 'Modern Living Room',
//     image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&h=1080',
//     category: 'Living Room'
//   },
//   {
//     id: 2,
//     name: 'Cozy Bedroom',
//     image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1920&h=1080',
//     category: 'Bedroom'
//   },
//   {
//     id: 3,
//     name: 'Minimalist Office',
//     image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=1080',
//     category: 'Office'
//   },
//   {
//     id: 4,
//     name: 'Scandinavian Living',
//     image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=1920&h=1080',
//     category: 'Living Room'
//   },
//   {
//     id: 5,
//     name: 'Luxury Bedroom',
//     image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1920&h=1080',
//     category: 'Bedroom'
//   },
//   {
//     id: 6,
//     name: 'Contemporary Dining',
//     image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&h=1080',
//     category: 'Dining Room'
//   },
//   {
//     id: 7,
//     name: 'Classic Study',
//     image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=1920&h=1080',
//     category: 'Office'
//   },
//   {
//     id: 8,
//     name: 'Bright Studio',
//     image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1920&h=1080',
//     category: 'Living Room'
//   }
// ];

// // Window frame styles
// const WINDOW_FRAMES = [
//   { id: 1, name: 'Classic White', color: '#FFFFFF', style: 'classic' },
//   { id: 2, name: 'Dark Wood', color: '#3E2723', style: 'wood' },
//   { id: 3, name: 'Black Modern', color: '#000000', style: 'modern' },
//   { id: 4, name: 'Natural Oak', color: '#C19A6B', style: 'wood' },
//   { id: 5, name: 'Gray Aluminum', color: '#9E9E9E', style: 'modern' },
//   { id: 6, name: 'Cream Classic', color: '#F5F5DC', style: 'classic' }
// ];

// export default function CurtainVisualizer() {
//   const [selectedCurtain, setSelectedCurtain] = useState(null);
//   const [width, setWidth] = useState(200);
//   const [height, setHeight] = useState(250);
//   const [unit, setUnit] = useState('cm');
//   const [background, setBackground] = useState(BACKGROUNDS[0]);
//   const [windowFrame, setWindowFrame] = useState(WINDOW_FRAMES[0]);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [curtainOpen, setCurtainOpen] = useState(50);
//   const [showSettings, setShowSettings] = useState(false);
//   const [lighting, setLighting] = useState('day');
//   const [favorites, setFavorites] = useState([]);
//   const [showVisualization, setShowVisualization] = useState(false);
//   const [autoPlay, setAutoPlay] = useState(false);

//   // Load favorites from localStorage
//   useEffect(() => {
//     const saved = localStorage.getItem('curtainFavorites');
//     if (saved) {
//       setFavorites(JSON.parse(saved));
//     }
//   }, []);

//   // Auto-play animation
//   useEffect(() => {
//     if (autoPlay && showVisualization) {
//       const interval = setInterval(() => {
//         setCurtainOpen(prev => {
//           if (prev >= 100) return 0;
//           return prev + 2;
//         });
//       }, 50);
//       return () => clearInterval(interval);
//     }
//   }, [autoPlay, showVisualization]);

//   const openCurtain = () => {
//     setIsAnimating(true);
//     let current = 0;
//     const interval = setInterval(() => {
//       current += 2;
//       setCurtainOpen(current);
//       if (current >= 100) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 20);
//   };

//   const closeCurtain = () => {
//     setIsAnimating(true);
//     let current = 100;
//     const interval = setInterval(() => {
//       current -= 2;
//       setCurtainOpen(current);
//       if (current <= 0) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 20);
//   };

//   const resetCurtain = () => {
//     setCurtainOpen(50);
//   };

//   const calculatePrice = () => {
//     if (!selectedCurtain) return 0;
//     const widthInMeters = unit === 'cm' ? width / 100 : width * 2.54 / 100;
//     const heightInMeters = unit === 'cm' ? height / 100 : height * 2.54 / 100;
//     const area = widthInMeters * heightInMeters;
//     return (selectedCurtain.price * area).toFixed(2);
//   };

//   const saveFavorite = () => {
//     if (!selectedCurtain) return;
//     const favorite = {
//       id: Date.now(),
//       curtain: selectedCurtain,
//       width,
//       height,
//       unit,
//       background,
//       windowFrame,
//       timestamp: new Date().toISOString()
//     };
//     const updated = [...favorites, favorite];
//     setFavorites(updated);
//     localStorage.setItem('curtainFavorites', JSON.stringify(updated));
//     alert('Saved to favorites!');
//   };

//   const exportVisualization = () => {
//     const data = {
//       curtain: selectedCurtain,
//       dimensions: { width, height, unit },
//       background: background.name,
//       windowFrame: windowFrame.name,
//       price: calculatePrice()
//     };
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `curtain-visualization-${Date.now()}.json`;
//     a.click();
//   };

//   const convertUnit = (value, from, to) => {
//     if (from === to) return value;
//     if (from === 'cm' && to === 'inch') return (value / 2.54).toFixed(1);
//     if (from === 'inch' && to === 'cm') return (value * 2.54).toFixed(1);
//     return value;
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Header */}
//       <div className="bg-white shadow-md border-b border-gray-200">
//         <div className="max-w-7xl mx-auto px-4 py-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h1 className="text-3xl font-bold text-gray-800">Curtain Visualizer Pro</h1>
//               <p className="text-gray-600 mt-1">Design and preview your perfect curtains</p>
//             </div>
//             <button
//               onClick={() => setShowSettings(!showSettings)}
//               className="p-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
//             >
//               <Settings size={24} />
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="max-w-7xl mx-auto px-4 py-8">
//         {!showVisualization ? (
//           // Gallery View
//           <div>
//             <div className="mb-8">
//               <h2 className="text-2xl font-bold text-gray-800 mb-4">Select Your Curtain</h2>
//               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//                 {CURTAIN_SAMPLES.map(curtain => (
//                   <div
//                     key={curtain.id}
//                     onClick={() => setSelectedCurtain(curtain)}
//                     className={`bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 ${
//                       selectedCurtain?.id === curtain.id ? 'ring-4 ring-blue-500' : ''
//                     }`}
//                   >
//                     <div 
//                       className="h-48 relative"
//                       style={{
//                         backgroundColor: curtain.color,
//                         backgroundImage: `url(${curtain.image})`,
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center'
//                       }}
//                     >
//                       <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-semibold">
//                         ${curtain.price}/m²
//                       </div>
//                     </div>
//                     <div className="p-4">
//                       <h3 className="font-bold text-gray-800 mb-1">{curtain.name}</h3>
//                       <p className="text-sm text-gray-600">{curtain.type}</p>
//                       <div className="mt-2 flex items-center justify-between">
//                         <span className="text-xs bg-gray-100 px-2 py-1 rounded">{curtain.pattern}</span>
//                         <div 
//                           className="w-6 h-6 rounded-full border-2 border-gray-300"
//                           style={{ backgroundColor: curtain.color }}
//                         ></div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Dimensions Input */}
//             {selectedCurtain && (
//               <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
//                 <h3 className="text-xl font-bold text-gray-800 mb-4">Window Dimensions</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
//                     <div className="flex gap-2">
//                       <input
//                         type="number"
//                         value={width}
//                         onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
//                         className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         min="0"
//                       />
//                       <select
//                         value={unit}
//                         onChange={(e) => {
//                           const newUnit = e.target.value;
//                           setWidth(parseFloat(convertUnit(width, unit, newUnit)));
//                           setHeight(parseFloat(convertUnit(height, unit, newUnit)));
//                           setUnit(newUnit);
//                         }}
//                         className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
//                       >
//                         <option value="cm">cm</option>
//                         <option value="inch">inch</option>
//                       </select>
//                     </div>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
//                     <div className="flex gap-2">
//                       <input
//                         type="number"
//                         value={height}
//                         onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
//                         className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                         min="0"
//                       />
//                       <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-600">
//                         {unit}
//                       </div>
//                     </div>
//                   </div>
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Price</label>
//                     <div className="px-4 py-3 border border-gray-300 rounded-lg bg-green-50 text-green-700 font-bold text-xl">
//                       ${calculatePrice()}
//                     </div>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setShowVisualization(true)}
//                   className="mt-6 w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition"
//                 >
//                   Visualize Curtain
//                 </button>
//               </div>
//             )}

//             {/* Favorites */}
//             {favorites.length > 0 && (
//               <div className="bg-white rounded-xl shadow-lg p-6">
//                 <h3 className="text-xl font-bold text-gray-800 mb-4">Saved Favorites</h3>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//                   {favorites.slice(-6).reverse().map(fav => (
//                     <div key={fav.id} className="border border-gray-200 rounded-lg p-4">
//                       <div className="flex items-start justify-between mb-2">
//                         <h4 className="font-semibold text-gray-800">{fav.curtain.name}</h4>
//                         <button
//                           onClick={() => {
//                             setSelectedCurtain(fav.curtain);
//                             setWidth(fav?.width);
//                             setHeight(fav?.height);
//                             setUnit(fav?.unit);
//                             setBackground(fav.background);
//                             setWindowFrame(fav.windowFrame);
//                           }}
//                           className="text-blue-600 text-sm hover:underline"
//                         >
//                           Load
//                         </button>
//                       </div>
//                       <p className="text-sm text-gray-600">
//                         {fav?.width} x {fav?.height} {fav?.unit}
//                       </p>
//                       <p className="text-xs text-gray-500 mt-1">
//                         {new Date(fav.timestamp).toLocaleDateString()}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         ) : (
//           // Visualization View
//           <div>
//             <div className="mb-4 flex items-center justify-between">
//               <button
//                 onClick={() => setShowVisualization(false)}
//                 className="flex items-center gap-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
//               >
//                 <X size={20} /> Back to Gallery
//               </button>
//               <div className="flex gap-2">
//                 <button
//                   onClick={saveFavorite}
//                   className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
//                 >
//                   <Save size={20} /> Save
//                 </button>
//                 <button
//                   onClick={exportVisualization}
//                   className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
//                 >
//                   <Download size={20} /> Export
//                 </button>
//               </div>
//             </div>

//             {/* Visualization Area */}
//             <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
//               <div 
//                 className="relative aspect-video overflow-hidden"
//                 style={{
//                   backgroundImage: `url(${background.image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'center',
//                   filter: lighting === 'night' ? 'brightness(0.6)' : 'brightness(1)'
//                 }}
//               >
//                 {/* Window Frame */}
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <div 
//                     className="relative"
//                     style={{
//                       width: `${Math.min(width / 2, 400)}px`,
//                       height: `${Math.min(height / 2, 500)}px`,
//                     }}
//                   >
//                     {/* Window Border */}
//                     <div 
//                       className="absolute inset-0 border-8 rounded-lg shadow-2xl"
//                       style={{
//                         borderColor: windowFrame.color,
//                         backgroundColor: 'rgba(255, 255, 255, 0.3)'
//                       }}
//                     >
//                       {/* Window Panes */}
//                       <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1 p-2">
//                         {[1, 2, 3, 4].map(i => (
//                           <div 
//                             key={i}
//                             className="bg-white bg-opacity-10 backdrop-blur-sm border border-white border-opacity-30"
//                           ></div>
//                         ))}
//                       </div>
//                     </div>

//                     {/* Curtain Rod */}
//                     <div 
//                       className="absolute -top-8 left-0 right-0 h-4 rounded-full shadow-lg"
//                       style={{ backgroundColor: windowFrame.color }}
//                     ></div>

//                     {/* Left Curtain */}
//                     <div 
//                       className="absolute top-0 left-0 bottom-0 transition-all duration-500 shadow-2xl overflow-hidden"
//                       style={{
//                         width: `${50 - curtainOpen / 2}%`,
//                         backgroundColor: selectedCurtain?.color,
//                         backgroundImage: `url(${selectedCurtain?.image})`,
//                         backgroundSize: 'cover',
//                         opacity: selectedCurtain?.opacity,
//                         transform: 'scaleX(1)',
//                         transformOrigin: 'left'
//                       }}
//                     >
//                       <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-10"></div>
//                     </div>

//                     {/* Right Curtain */}
//                     <div 
//                       className="absolute top-0 right-0 bottom-0 transition-all duration-500 shadow-2xl overflow-hidden"
//                       style={{
//                         width: `${50 - curtainOpen / 2}%`,
//                         backgroundColor: selectedCurtain?.color,
//                         backgroundImage: `url(${selectedCurtain?.image})`,
//                         backgroundSize: 'cover',
//                         opacity: selectedCurtain?.opacity,
//                         transform: 'scaleX(1)',
//                         transformOrigin: 'right'
//                       }}
//                     >
//                       <div className="absolute inset-0 bg-gradient-to-l from-black to-transparent opacity-10"></div>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Info Overlay */}
//                 <div className="absolute top-4 left-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
//                   <h3 className="font-bold text-gray-800">{selectedCurtain?.name}</h3>
//                   <p className="text-sm text-gray-600">{width} x {height} {unit}</p>
//                   <p className="text-sm font-semibold text-green-600 mt-1">${calculatePrice()}</p>
//                 </div>

//                 {/* Lighting Indicator */}
//                 <div className="absolute top-4 right-4">
//                   <button
//                     onClick={() => setLighting(lighting === 'day' ? 'night' : 'day')}
//                     className="p-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-lg shadow-lg hover:bg-opacity-100 transition"
//                   >
//                     {lighting === 'day' ? <Sun className="text-yellow-500" size={24} /> : <Moon className="text-blue-500" size={24} />}
//                   </button>
//                 </div>
//               </div>

//               {/* Controls */}
//               <div className="p-6 bg-gray-50 border-t border-gray-200">
//                 <div className="mb-4">
//                   <div className="flex items-center justify-between mb-2">
//                     <span className="text-sm font-medium text-gray-700">Curtain Position</span>
//                     <span className="text-sm text-gray-600">{curtainOpen}% open</span>
//                   </div>
//                   <input
//                     type="range"
//                     min="0"
//                     max="100"
//                     value={curtainOpen}
//                     onChange={(e) => setCurtainOpen(parseFloat(e.target.value))}
//                     className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
//                     disabled={isAnimating}
//                   />
//                 </div>

//                 <div className="flex flex-wrap gap-3">
//                   <button
//                     onClick={closeCurtain}
//                     disabled={isAnimating}
//                     className="flex-1 min-w-[120px] px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
//                   >
//                     Close Curtain
//                   </button>
//                   <button
//                     onClick={openCurtain}
//                     disabled={isAnimating}
//                     className="flex-1 min-w-[120px] px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50"
//                   >
//                     Open Curtain
//                   </button>
//                   <button
//                     onClick={resetCurtain}
//                     className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition flex items-center gap-2"
//                   >
//                     <RotateCcw size={20} /> Reset
//                   </button>
//                   <button
//                     onClick={() => setAutoPlay(!autoPlay)}
//                     className={`px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2 ${
//                       autoPlay ? 'bg-red-600 text-white hover:bg-red-700' : 'bg-purple-600 text-white hover:bg-purple-700'
//                     }`}
//                   >
//                     {autoPlay ? <><Pause size={20} /> Stop</> : <><Play size={20} /> Auto Play</>}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Settings Panel */}
//       {showSettings && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
//               <h2 className="text-2xl font-bold text-gray-800">Settings & Customization</h2>
//               <button
//                 onClick={() => setShowSettings(false)}
//                 className="p-2 hover:bg-gray-100 rounded-lg transition"
//               >
//                 <X size={24} />
//               </button>
//             </div>

//             <div className="p-6">
//               {/* Backgrounds */}
//               <div className="mb-8">
//                 <h3 className="text-lg font-bold text-gray-800 mb-4">Background Room</h3>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                   {BACKGROUNDS.map(bg => (
//                     <div
//                       key={bg.id}
//                       onClick={() => setBackground(bg)}
//                       className={`cursor-pointer rounded-lg overflow-hidden border-4 transition ${
//                         background.id === bg.id ? 'border-blue-500' : 'border-transparent'
//                       }`}
//                     >
//                       <img src={bg.image} alt={bg.name} className="w-full h-32 object-cover" />
//                       <div className="p-2 bg-white">
//                         <p className="text-sm font-semibold text-gray-800">{bg.name}</p>
//                         <p className="text-xs text-gray-600">{bg.category}</p>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Window Frames */}
//               <div>
//                 <h3 className="text-lg font-bold text-gray-800 mb-4">Window Frame Style</h3>
//                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
//                   {WINDOW_FRAMES.map(frame => (
//                     <div
//                       key={frame.id}
//                       onClick={() => setWindowFrame(frame)}
//                       className={`cursor-pointer rounded-lg border-4 p-4 transition ${
//                         windowFrame.id === frame.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
//                       }`}
//                     >
//                       <div 
//                         className="w-full h-16 rounded mb-2 border-4"
//                         style={{ borderColor: frame.color, backgroundColor: 'rgba(255,255,255,0.5)' }}
//                       ></div>
//                       <p className="text-sm font-semibold text-gray-800 text-center">{frame.name}</p>
//                       <p className="text-xs text-gray-600 text-center">{frame.style}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

















import React, { useState, useEffect } from 'react';
import CurtainGallery from './components/CurtainGallery';
import VisualizationPreview from './components/VisualizationPreview';
import DimensionInput from './components/DimensionInput';
import SettingsPanel from './components/SettingsPanel';
import SavedFavorites from './components/SavedFavorites';
import { Settings, ArrowLeft } from 'lucide-react';
import { CURTAIN_SAMPLES, BACKGROUNDS, WINDOW_FRAMES } from './data/Catalogdata';

function App() {
  const [selectedCurtain, setSelectedCurtain] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 200, height: 250, unit: 'cm' });
  const [background, setBackground] = useState(BACKGROUNDS[0]);
  const [windowFrame, setWindowFrame] = useState(WINDOW_FRAMES[0]);
  const [showVisualization, setShowVisualization] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [lighting, setLighting] = useState('day');

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('curtainFavorites');
    if (saved) {
      try {
        setFavorites(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading favorites:', e);
      }
    }
  }, []);

  const saveFavorite = () => {
    if (!selectedCurtain) return;
    
    const favorite = {
      id: Date.now(),
      curtain: selectedCurtain,
      dimensions,
      background,
      windowFrame,
      lighting,
      timestamp: new Date().toISOString()
    };
    
    const updated = [...favorites, favorite];
    setFavorites(updated);
    localStorage.setItem('curtainFavorites', JSON.stringify(updated));
    alert('Saved to favorites!');
  };

  const loadFavorite = (favorite) => {
    setSelectedCurtain(favorite.curtain);
    setDimensions(favorite.dimensions);
    setBackground(favorite.background);
    setWindowFrame(favorite.windowFrame);
    setLighting(favorite.lighting);
    setShowVisualization(true);
  };

  const calculatePrice = () => {
    if (!selectedCurtain) return 0;
    const widthInMeters = dimensions?.unit === 'cm' ? dimensions?.width / 100 : dimensions?.width * 2.54 / 100;
    const heightInMeters = dimensions?.unit === 'cm' ? dimensions?.height / 100 : dimensions?.height * 2.54 / 100;
    const area = widthInMeters * heightInMeters;
    return (selectedCurtain.price * area).toFixed(2);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 to-gray-800 shadow-2xl border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {showVisualization && (
                <button
                  onClick={() => setShowVisualization(false)}
                  className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                >
                  <ArrowLeft size={24} />
                </button>
              )}
              <div>
                <h1 className="text-3xl font-bold text-white">Curtain Visualizer Pro</h1>
                <p className="text-gray-400 mt-1">Realistic 3D Curtain Preview</p>
              </div>
            </div>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
            >
              <Settings size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {!showVisualization ? (
          <div className="space-y-8">
            {/* Curtain Gallery */}
            <CurtainGallery
              curtains={CURTAIN_SAMPLES}
              selectedCurtain={selectedCurtain}
              onSelectCurtain={setSelectedCurtain}
            />

            {/* Dimension Input */}
            {selectedCurtain && (
              <DimensionInput
                dimensions={dimensions}
                setDimensions={setDimensions}
                selectedCurtain={selectedCurtain}
                calculatePrice={calculatePrice}
                onVisualize={() => setShowVisualization(true)}
              />
            )}

            {/* Saved Favorites */}
            <SavedFavorites
              favorites={favorites}
              onLoadFavorite={loadFavorite}
            />
          </div>
        ) : (
          /* Visualization Preview */
          <VisualizationPreview
            selectedCurtain={selectedCurtain}
            dimensions={dimensions}
            background={background}
            windowFrame={windowFrame}
            lighting={lighting}
            setLighting={setLighting}
            calculatePrice={calculatePrice}
            onSave={saveFavorite}
          />
        )}
      </main>

      {/* Settings Panel */}
      {showSettings && (
        <SettingsPanel
          background={background}
          setBackground={setBackground}
          windowFrame={windowFrame}
          setWindowFrame={setWindowFrame}
          lighting={lighting}
          setLighting={setLighting}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;