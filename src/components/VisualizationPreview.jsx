// import React, { useState, useEffect } from 'react';
// import { Sun, Moon, Play, Pause, RotateCcw, Save, Download, Maximize2, Eye } from 'lucide-react';

// export default function VisualizationPreview({ 
//   selectedCurtain, 
//   dimensions, 
//   background, 
//   windowFrame,
//   lighting,
//   setLighting,
//   calculatePrice,
//   onSave 
// }) {
//   const [curtainOpen, setCurtainOpen] = useState(25);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [autoPlay, setAutoPlay] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);
//   const [viewMode, setViewMode] = useState('realistic'); // realistic, technical

//   // Auto-play animation
//   useEffect(() => {
//     if (autoPlay) {
//       const interval = setInterval(() => {
//         setCurtainOpen(prev => {
//           if (prev >= 100) return 0;
//           return prev + 1;
//         });
//       }, 30);
//       return () => clearInterval(interval);
//     }
//   }, [autoPlay]);

//   const openCurtain = () => {
//     setIsAnimating(true);
//     setAutoPlay(false);
//     let current = curtainOpen;
//     const interval = setInterval(() => {
//       current += 2;
//       setCurtainOpen(current);
//       if (current >= 100) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 15);
//   };

//   const closeCurtain = () => {
//     setIsAnimating(true);
//     setAutoPlay(false);
//     let current = curtainOpen;
//     const interval = setInterval(() => {
//       current -= 2;
//       setCurtainOpen(current);
//       if (current <= 0) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 15);
//   };

//   const resetCurtain = () => {
//     setAutoPlay(false);
//     setCurtainOpen(25);
//   };

//   const exportVisualization = () => {
//     const data = {
//       curtain: selectedCurtain.name,
//       dimensions: `${dimensions??.widthh} x ${dimensions?.height} ${dimensions?.unit}`,
//       background: background.name,
//       windowFrame: windowFrame.name,
//       price: `$${calculatePrice()}`,
//       lighting: lighting,
//       timestamp: new Date().toISOString()
//     };
    
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `curtain-${selectedCurtain.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
//     a.click();
//   };

//   // Calculate responsive curtain dimensions
//   const getCurtainDimensions = () => {
//     const baseWidth = Math.min(dimensions??.widthh * 2, 800);
//     const baseHeight = Math.min(dimensions?.height * 2.5, 700);
//     return { width: baseWidth, height: baseHeight };
//   };

//   const curtainDims = getCurtainDimensions();

//   return (
//     <div className={`${fullscreen ? 'fixed inset-0 z-50' : 'relative'}`}>
//       {/* Top Controls */}
//       <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-t-2xl p-4 border border-gray-700 border-b-0">
//         <div className="flex items-center justify-between flex-wrap gap-4">
//           <div className="bg-gray-900 bg-opacity-80 backdrop-blur-sm rounded-lg px-4 py-3 border border-gray-600">
//             <h3 className="font-bold text-white text-lg">{selectedCurtain.name}</h3>
//             <p className="text-sm text-gray-300">
//               {dimensions??.widthh} x {dimensions?.height} {dimensions?.unit} • ${calculatePrice()}
//             </p>
//           </div>

//           <div className="flex gap-2 flex-wrap">
//             <button
//               onClick={() => setLighting(lighting === 'day' ? 'night' : 'day')}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title={`Switch to ${lighting === 'day' ? 'night' : 'day'} mode`}
//             >
//               {lighting === 'day' ? <Moon size={20} /> : <Sun size={20} />}
//             </button>
            
//             <button
//               onClick={() => setViewMode(viewMode === 'realistic' ? 'technical' : 'realistic')}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title="Toggle view mode"
//             >
//               <Eye size={20} />
//             </button>

//             <button
//               onClick={() => setFullscreen(!fullscreen)}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title="Toggle fullscreen"
//             >
//               <Maximize2 size={20} />
//             </button>

//             <button
//               onClick={onSave}
//               className="flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition shadow-lg font-semibold"
//             >
//               <Save size={20} /> Save
//             </button>

//             <button
//               onClick={exportVisualization}
//               className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition shadow-lg font-semibold"
//             >
//               <Download size={20} /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Visualization Container */}
//       <div 
//         className={`relative ${fullscreen ? 'h-screen' : 'h-[600px] lg:h-[700px]'} bg-gray-900 rounded-b-2xl overflow-hidden shadow-2xl border border-gray-700 border-t-0`}
//       >
//         {/* Background Room */}
//         <div 
//           className="absolute inset-0 bg-cover bg-center transition-all duration-500"
//           style={{
//             backgroundImage: `url(${background.image})`,
//             filter: lighting === 'night' ? 'brightness(0.4)' : 'brightness(1)',
//           }}
//         >
//           {/* Night Mode Overlay */}
//           {lighting === 'night' && (
//             <div className="absolute inset-0 bg-blue-900 bg-opacity-20"></div>
//           )}
//         </div>

//         {/* Window and Curtain */}
//         <div className="absolute inset-0 flex items-center justify-center p-4">
//           <div 
//             className="relative shadow-2xl"
//             style={{
//               width: `${curtainDims??.widthh}px`,
//               height: `${curtainDims?.height}px`,
//               maxWidth: '95vw',
//               maxHeight: '85vh'
//             }}
//           >
//             {/* Curtain Rod */}
//             <div 
//               className="absolute -top-6 left-0 right-0 h-3 rounded-full shadow-2xl z-30"
//               style={{ 
//                 backgroundColor: windowFrame.color,
//                 boxShadow: `0 4px 20px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.2)`
//               }}
//             >
//               {/* Rod Finials */}
//               <div 
//                 className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full"
//                 style={{ backgroundColor: windowFrame.color }}
//               ></div>
//               <div 
//                 className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full"
//                 style={{ backgroundColor: windowFrame.color }}
//               ></div>
              
//               {/* Curtain Rings */}
//               {[0, 20, 40, 60, 80, 100].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 w-2 h-5 rounded-full opacity-60"
//                   style={{ 
//                     left: `${pos}%`,
//                     backgroundColor: windowFrame.borderColor,
//                     transform: 'translateX(-50%)'
//                   }}
//                 ></div>
//               ))}
//             </div>

//             {/* Window Frame */}
//             <div 
//               className="absolute inset-0 rounded-lg shadow-2xl z-10"
//               style={{
//                 borderWidth: `${windowFrame.thickness}px`,
//                 borderColor: windowFrame.color,
//                 backgroundColor: 'rgba(255, 255, 255, 0.15)',
//                 backdropFilter: 'blur(2px)'
//               }}
//             >
//               {/* Window Panes */}
//               <div className="absolute inset-0 grid grid-cols-2 gap-1 p-2">
//                 <div className="bg-gradient-to-br from-white via-blue-50 to-white opacity-40 backdrop-blur-sm border border-white border-opacity-30 rounded"></div>
//                 <div className="bg-gradient-to-br from-white via-blue-50 to-white opacity-40 backdrop-blur-sm border border-white border-opacity-30 rounded"></div>
//                 <div className="bg-gradient-to-br from-white via-blue-50 to-white opacity-40 backdrop-blur-sm border border-white border-opacity-30 rounded"></div>
//                 <div className="bg-gradient-to-br from-white via-blue-50 to-white opacity-40 backdrop-blur-sm border border-white border-opacity-30 rounded"></div>
//               </div>

//               {/* Window Mullion */}
//               <div 
//                 className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-20"
//                 style={{ 
//                   width: `${windowFrame.thickness}px`,
//                   backgroundColor: windowFrame.color 
//                 }}
//               ></div>
//               <div 
//                 className="absolute left-0 right-0 top-1/2 -translate-y-1/2 z-20"
//                 style={{ 
//                   height: `${windowFrame.thickness}px`,
//                   backgroundColor: windowFrame.color 
//                 }}
//               ></div>
//             </div>

//             {/* Left Curtain Panel */}
//             <div 
//               className="absolute top-0 left-0 bottom-0 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
//               style={{
//                 width: `${50 - (curtainOpen / 2)}%`,
//                 backgroundColor: selectedCurtain.color,
//                 transform: 'translateZ(0)',
//               }}
//             >
//               {/* Fabric Texture */}
//               <div 
//                 className="absolute inset-0 opacity-40"
//                 style={{
//                   backgroundImage: `url(${selectedCurtain.image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'center',
//                   mixBlendMode: 'overlay'
//                 }}
//               ></div>

//               {/* Gradient Shadows */}
//               <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-20"></div>
//               <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-10"></div>

//               {/* Fabric Folds */}
//               {[10, 25, 40, 55, 70, 85].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 bottom-0 w-1 bg-black opacity-10"
//                   style={{ left: `${pos}%` }}
//                 ></div>
//               ))}

//               {/* Sheen Effect */}
//               {selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' ? (
//                 <div 
//                   className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-20"
//                   style={{ mixBlendMode: 'soft-light' }}
//                 ></div>
//               ) : null}
//             </div>

//             {/* Right Curtain Panel */}
//             <div 
//               className="absolute top-0 right-0 bottom-0 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
//               style={{
//                 width: `${50 - (curtainOpen / 2)}%`,
//                 backgroundColor: selectedCurtain.color,
//                 transform: 'translateZ(0)',
//               }}
//             >
//               {/* Fabric Texture */}
//               <div 
//                 className="absolute inset-0 opacity-40"
//                 style={{
//                   backgroundImage: `url(${selectedCurtain.image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'center',
//                   mixBlendMode: 'overlay'
//                 }}
//               ></div>

//               {/* Gradient Shadows */}
//               <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-transparent opacity-20"></div>
//               <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-10"></div>

//               {/* Fabric Folds */}
//               {[15, 30, 45, 60, 75, 90].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 bottom-0 w-1 bg-black opacity-10"
//                   style={{ left: `${pos}%` }}
//                 ></div>
//               ))}

//               {/* Sheen Effect */}
//               {selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' ? (
//                 <div 
//                   className="absolute inset-0 bg-gradient-to-bl from-white to-transparent opacity-20"
//                   style={{ mixBlendMode: 'soft-light' }}
//                 ></div>
//               ) : null}
//             </div>

//             {/* Technical View Overlay */}
//             {viewMode === 'technical' && (
//               <div className="absolute -bottom-20 left-0 right-0 bg-gray-900 bg-opacity-90 backdrop-blur-sm p-4 rounded-lg border border-gray-600 z-40">
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
//                   <div>
//                     <p className="text-gray-400">Material</p>
//                     <p className="text-white font-semibold">{selectedCurtain.type}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Opacity</p>
//                     <p className="text-white font-semibold">{Math.round(selectedCurtain.opacity * 100)}%</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Weight</p>
//                     <p className="text-white font-semibold capitalize">{selectedCurtain.texture}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Pattern</p>
//                     <p className="text-white font-semibold capitalize">{selectedCurtain.pattern}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Info Badge */}
//         <div className="absolute bottom-6 left-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-700 max-w-xs">
//           <div className="flex items-center gap-3 mb-2">
//             <div 
//               className="w-12 h-12 rounded-lg shadow-lg border-2"
//               style={{ 
//                 backgroundColor: selectedCurtain.color,
//                 borderColor: selectedCurtain.secondaryColor 
//               }}
//             ></div>
//             <div>
//               <h4 className="font-bold text-white text-sm">{selectedCurtain.name}</h4>
//               <p className="text-xs text-gray-400">{selectedCurtain.type}</p>
//             </div>
//           </div>
//           <div className="space-y-1 text-xs text-gray-300">
//             <p>Dimensions: {dimensions??.widthh} x {dimensions?.height} {dimensions?.unit}</p>
//             <p className="text-green-400 font-semibold">Price: ${calculatePrice()}</p>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Controls */}
//       <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-b-2xl p-6 border border-gray-700 border-t-0 mt-[-1px]">
//         {/* Curtain Position Slider */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-3">
//             <span className="text-sm font-medium text-gray-300">Curtain Opening</span>
//             <span className="text-sm text-blue-400 font-semibold">{curtainOpen}% open</span>
//           </div>
//           <input
//             type="range"
//             min="0"
//             max="100"
//             value={curtainOpen}
//             onChange={(e) => {
//               setAutoPlay(false);
//               setCurtainOpen(parseFloat(e.target.value));
//             }}
//             className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
//             style={{
//               background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${curtainOpen}%, #374151 ${curtainOpen}%, #374151 100%)`
//             }}
//             disabled={isAnimating}
//           />
//         </div>

//         {/* Action Buttons */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//           <button
//             onClick={closeCurtain}
//             disabled={isAnimating || curtainOpen === 0}
//             className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Close Curtain
//           </button>

//           <button
//             onClick={openCurtain}
//             disabled={isAnimating || curtainOpen === 100}
//             className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Open Curtain
//           </button>

//           <button
//             onClick={resetCurtain}
//             className="px-6 py-4 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2"
//           >
//             <RotateCcw size={20} /> Reset
//           </button>

//           <button
//             onClick={() => setAutoPlay(!autoPlay)}
//             className={`px-6 py-4 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2 ${
//               autoPlay 
//                 ? 'bg-red-600 hover:bg-red-700 text-white' 
//                 : 'bg-purple-600 hover:bg-purple-700 text-white'
//             }`}
//           >
//             {autoPlay ? (
//               <><Pause size={20} /> Stop</>
//             ) : (
//               <><Play size={20} /> Auto</>
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }







// import React, { useState, useEffect } from 'react';
// import { Sun, Moon, Play, Pause, RotateCcw, Save, Download, Maximize2, Eye } from 'lucide-react';

// export default function VisualizationPreview({ 
//   selectedCurtain, 
//   dimensions, 
//   background, 
//   windowFrame,
//   lighting,
//   setLighting,
//   calculatePrice,
//   onSave 
// }) {
//   const [curtainOpen, setCurtainOpen] = useState(25);
//   const [isAnimating, setIsAnimating] = useState(false);
//   const [autoPlay, setAutoPlay] = useState(false);
//   const [fullscreen, setFullscreen] = useState(false);
//   const [viewMode, setViewMode] = useState('realistic'); // realistic, technical

//   // Auto-play animation
//   useEffect(() => {
//     if (autoPlay) {
//       const interval = setInterval(() => {
//         setCurtainOpen(prev => {
//           if (prev >= 100) return 0;
//           return prev + 1;
//         });
//       }, 30);
//       return () => clearInterval(interval);
//     }
//   }, [autoPlay]);

//   const openCurtain = () => {
//     setIsAnimating(true);
//     setAutoPlay(false);
//     let current = curtainOpen;
//     const interval = setInterval(() => {
//       current += 2;
//       setCurtainOpen(current);
//       if (current >= 100) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 15);
//   };

//   const closeCurtain = () => {
//     setIsAnimating(true);
//     setAutoPlay(false);
//     let current = curtainOpen;
//     const interval = setInterval(() => {
//       current -= 2;
//       setCurtainOpen(current);
//       if (current <= 0) {
//         clearInterval(interval);
//         setIsAnimating(false);
//       }
//     }, 15);
//   };

//   const resetCurtain = () => {
//     setAutoPlay(false);
//     setCurtainOpen(25);
//   };

//   const exportVisualization = () => {
//     const data = {
//       curtain: selectedCurtain.name,
//       dimensions: `${dimensions??.widthh} x ${dimensions?.height} ${dimensions?.unit}`,
//       background: background.name,
//       windowFrame: windowFrame.name,
//       price: `$${calculatePrice()}`,
//       lighting: lighting,
//       timestamp: new Date().toISOString()
//     };
    
//     const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `curtain-${selectedCurtain.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
//     a.click();
//   };

//   return (
//     <div className={`${fullscreen ? 'fixed inset-0 z-50' : 'relative'}`}>
//       {/* Top Controls */}
//       <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-t-2xl p-4 border border-gray-700 border-b-0">
//         <div className="flex items-center justify-between flex-wrap gap-4">
//           <div className="bg-gray-900 bg-opacity-80 backdrop-blur-sm rounded-lg px-4 py-3 border border-gray-600">
//             <h3 className="font-bold text-white text-lg">{selectedCurtain.name}</h3>
//             <p className="text-sm text-gray-300">
//               {dimensions??.widthh} x {dimensions?.height} {dimensions?.unit} • ${calculatePrice()}
//             </p>
//           </div>

//           <div className="flex gap-2 flex-wrap">
//             <button
//               onClick={() => setLighting(lighting === 'day' ? 'night' : 'day')}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title={`Switch to ${lighting === 'day' ? 'night' : 'day'} mode`}
//             >
//               {lighting === 'day' ? <Moon size={20} /> : <Sun size={20} />}
//             </button>
            
//             <button
//               onClick={() => setViewMode(viewMode === 'realistic' ? 'technical' : 'realistic')}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title="Toggle view mode"
//             >
//               <Eye size={20} />
//             </button>

//             <button
//               onClick={() => setFullscreen(!fullscreen)}
//               className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
//               title="Toggle fullscreen"
//             >
//               <Maximize2 size={20} />
//             </button>

//             <button
//               onClick={onSave}
//               className="flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition shadow-lg font-semibold"
//             >
//               <Save size={20} /> Save
//             </button>

//             <button
//               onClick={exportVisualization}
//               className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition shadow-lg font-semibold"
//             >
//               <Download size={20} /> Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Visualization Container - WINDOW BACKGROUND ONLY */}
//       <div 
//         className={`relative ${fullscreen ? 'h-screen' : 'h-[600px] lg:h-[700px]'} bg-gray-900 rounded-b-2xl overflow-hidden shadow-2xl border border-gray-700 border-t-0`}
//       >
//         {/* Window Background - This IS the window, not a room with windows */}
//         <div 
//           className="absolute inset-0 bg-cover bg-center transition-all duration-500"
//           style={{
//             backgroundImage: `url(${background.image})`,
//             filter: lighting === 'night' ? 'brightness(0.5) saturate(0.8)' : 'brightness(1)',
//           }}
//         >
//           {/* Night Mode Overlay */}
//           {lighting === 'night' && (
//             <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-900 to-indigo-900 bg-opacity-40"></div>
//           )}
//         </div>

//         {/* Curtain Layer - Overlays directly on window */}
//         <div className="absolute inset-0 flex items-center justify-center">
//           <div 
//             className="relative w-full h-full flex items-center justify-center"
//           >
//             {/* Curtain Rod - Full Width */}
//             <div 
//               className="absolute top-4 left-0 right-0 h-3 rounded-full shadow-2xl z-30 mx-8"
//               style={{ 
//                 backgroundColor: windowFrame.color,
//                 boxShadow: `0 4px 20px rgba(0,0,0,0.5), inset 0 2px 4px rgba(255,255,255,0.2)`
//               }}
//             >
//               {/* Rod Finials */}
//               <div 
//                 className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full shadow-lg"
//                 style={{ backgroundColor: windowFrame.color }}
//               ></div>
//               <div 
//                 className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full shadow-lg"
//                 style={{ backgroundColor: windowFrame.color }}
//               ></div>
              
//               {/* Curtain Rings */}
//               {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 w-2 h-5 rounded-full opacity-70"
//                   style={{ 
//                     left: `${pos}%`,
//                     backgroundColor: windowFrame.borderColor,
//                     transform: 'translateX(-50%)'
//                   }}
//                 ></div>
//               ))}
//             </div>

//             {/* Left Curtain Panel */}
//             <div 
//               className="absolute top-6 left-8 bottom-8 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
//               style={{
//                 width: `calc(${50 - (curtainOpen / 2)}% - 2rem)`,
//                 backgroundColor: selectedCurtain.color,
//                 transform: 'translateZ(0)',
//               }}
//             >
//               {/* Fabric Texture */}
//               <div 
//                 className="absolute inset-0 opacity-30"
//                 style={{
//                   backgroundImage: `url(${selectedCurtain.image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'center',
//                   mixBlendMode: 'overlay'
//                 }}
//               ></div>

//               {/* Gradient Shadows for Depth */}
//               <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-25"></div>
//               <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-15"></div>

//               {/* Realistic Fabric Folds */}
//               {[8, 18, 28, 38, 48, 58, 68, 78, 88].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 bottom-0 w-1 bg-black opacity-15"
//                   style={{ left: `${pos}%` }}
//                 ></div>
//               ))}

//               {/* Fabric Sheen (for Velvet/Silk) */}
//               {(selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' || selectedCurtain.type === 'Satin') && (
//                 <div 
//                   className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-transparent opacity-20"
//                   style={{ mixBlendMode: 'soft-light' }}
//                 ></div>
//               )}

//               {/* Edge Shadow */}
//               <div className="absolute top-0 bottom-0 right-0 w-8 bg-gradient-to-l from-black to-transparent opacity-30"></div>
//             </div>

//             {/* Right Curtain Panel */}
//             <div 
//               className="absolute top-6 right-8 bottom-8 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
//               style={{
//                 width: `calc(${50 - (curtainOpen / 2)}% - 2rem)`,
//                 backgroundColor: selectedCurtain.color,
//                 transform: 'translateZ(0)',
//               }}
//             >
//               {/* Fabric Texture */}
//               <div 
//                 className="absolute inset-0 opacity-30"
//                 style={{
//                   backgroundImage: `url(${selectedCurtain.image})`,
//                   backgroundSize: 'cover',
//                   backgroundPosition: 'center',
//                   mixBlendMode: 'overlay'
//                 }}
//               ></div>

//               {/* Gradient Shadows for Depth */}
//               <div className="absolute inset-0 bg-gradient-to-l from-black via-transparent to-transparent opacity-25"></div>
//               <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-15"></div>

//               {/* Realistic Fabric Folds */}
//               {[12, 22, 32, 42, 52, 62, 72, 82, 92].map((pos, i) => (
//                 <div
//                   key={i}
//                   className="absolute top-0 bottom-0 w-1 bg-black opacity-15"
//                   style={{ left: `${pos}%` }}
//                 ></div>
//               ))}

//               {/* Fabric Sheen (for Velvet/Silk) */}
//               {(selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' || selectedCurtain.type === 'Satin') && (
//                 <div 
//                   className="absolute inset-0 bg-gradient-to-bl from-white via-transparent to-transparent opacity-20"
//                   style={{ mixBlendMode: 'soft-light' }}
//                 ></div>
//               )}

//               {/* Edge Shadow */}
//               <div className="absolute top-0 bottom-0 left-0 w-8 bg-gradient-to-r from-black to-transparent opacity-30"></div>
//             </div>

//             {/* Technical View Overlay */}
//             {viewMode === 'technical' && (
//               <div className="absolute bottom-8 left-8 right-8 bg-gray-900 bg-opacity-95 backdrop-blur-sm p-4 rounded-lg border border-gray-600 z-40">
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
//                   <div>
//                     <p className="text-gray-400">Material</p>
//                     <p className="text-white font-semibold">{selectedCurtain.type}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Opacity</p>
//                     <p className="text-white font-semibold">{Math.round(selectedCurtain.opacity * 100)}%</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Weight</p>
//                     <p className="text-white font-semibold capitalize">{selectedCurtain.texture}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Pattern</p>
//                     <p className="text-white font-semibold capitalize">{selectedCurtain.pattern}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Info Badge */}
//         <div className="absolute top-6 left-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-700 z-50">
//           <div className="flex items-center gap-3 mb-2">
//             <div 
//               className="w-12 h-12 rounded-lg shadow-lg border-2"
//               style={{ 
//                 backgroundColor: selectedCurtain.color,
//                 borderColor: selectedCurtain.secondaryColor 
//               }}
//             ></div>
//             <div>
//               <h4 className="font-bold text-white text-sm">{selectedCurtain.name}</h4>
//               <p className="text-xs text-gray-400">{selectedCurtain.type}</p>
//             </div>
//           </div>
//           <div className="space-y-1 text-xs text-gray-300">
//             <p>Window: {dimensions??.widthh} x {dimensions?.height} {dimensions?.unit}</p>
//             <p className="text-green-400 font-semibold">Price: ${calculatePrice()}</p>
//           </div>
//         </div>

//         {/* Window Background Info */}
//         <div className="absolute top-6 right-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-3 shadow-2xl border border-gray-700 z-50">
//           <p className="text-xs text-gray-400">Window Style</p>
//           <p className="text-sm font-semibold text-white">{background.name}</p>
//           <p className="text-xs text-gray-500">{background.category}</p>
//         </div>
//       </div>

//       {/* Bottom Controls */}
//       <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-b-2xl p-6 border border-gray-700 border-t-0 mt-[-1px]">
//         {/* Curtain Position Slider */}
//         <div className="mb-6">
//           <div className="flex items-center justify-between mb-3">
//             <span className="text-sm font-medium text-gray-300">Curtain Opening</span>
//             <span className="text-sm text-blue-400 font-semibold">{curtainOpen}% open</span>
//           </div>
//           <input
//             type="range"
//             min="0"
//             max="100"
//             value={curtainOpen}
//             onChange={(e) => {
//               setAutoPlay(false);
//               setCurtainOpen(parseFloat(e.target.value));
//             }}
//             className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
//             style={{
//               background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${curtainOpen}%, #374151 ${curtainOpen}%, #374151 100%)`
//             }}
//             disabled={isAnimating}
//           />
//         </div>

//         {/* Action Buttons */}
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
//           <button
//             onClick={closeCurtain}
//             disabled={isAnimating || curtainOpen === 0}
//             className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Close Curtain
//           </button>

//           <button
//             onClick={openCurtain}
//             disabled={isAnimating || curtainOpen === 100}
//             className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             Open Curtain
//           </button>

//           <button
//             onClick={resetCurtain}
//             className="px-6 py-4 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2"
//           >
//             <RotateCcw size={20} /> Reset
//           </button>

//           <button
//             onClick={() => setAutoPlay(!autoPlay)}
//             className={`px-6 py-4 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2 ${
//               autoPlay 
//                 ? 'bg-red-600 hover:bg-red-700 text-white' 
//                 : 'bg-purple-600 hover:bg-purple-700 text-white'
//             }`}
//           >
//             {autoPlay ? (
//               <><Pause size={20} /> Stop</>
//             ) : (
//               <><Play size={20} /> Auto</>
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }















import React, { useState, useEffect } from 'react';
import { Sun, Moon, Play, Pause, RotateCcw, Save, Download, Maximize2, Eye } from 'lucide-react';

export default function VisualizationPreview({ 
  selectedCurtain, 
  dimensions, 
  background, 
  windowFrame,
  lighting,
  setLighting,
  calculatePrice,
  onSave 
}) {
  const [curtainOpen, setCurtainOpen] = useState(25);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState('realistic'); // realistic, technical

  // Auto-play animation
  useEffect(() => {
    if (autoPlay) {
      const interval = setInterval(() => {
        setCurtainOpen(prev => {
          if (prev >= 100) return 0;
          return prev + 1;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [autoPlay]);

  const openCurtain = () => {
    setIsAnimating(true);
    setAutoPlay(false);
    let current = curtainOpen;
    const interval = setInterval(() => {
      current += 2;
      setCurtainOpen(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 15);
  };

  const closeCurtain = () => {
    setIsAnimating(true);
    setAutoPlay(false);
    let current = curtainOpen;
    const interval = setInterval(() => {
      current -= 2;
      setCurtainOpen(current);
      if (current <= 0) {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 15);
  };

  const resetCurtain = () => {
    setAutoPlay(false);
    setCurtainOpen(25);
  };

  const exportVisualization = () => {
    const data = {
      curtain: selectedCurtain.name,
      dimensions: `${dimensions?.width} x ${dimensions?.height} ${dimensions?.unit}`,
      background: background.name,
      windowFrame: windowFrame.name,
      price: `$${calculatePrice()}`,
      lighting: lighting,
      timestamp: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `curtain-${selectedCurtain.name.replace(/\s+/g, '-')}-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className={`${fullscreen ? 'fixed inset-0 z-50' : 'relative'}`}>
      {/* Top Controls */}
      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-t-2xl p-4 border border-gray-700 border-b-0">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="bg-gray-900 bg-opacity-80 backdrop-blur-sm rounded-lg px-4 py-3 border border-gray-600">
            <h3 className="font-bold text-white text-lg">{selectedCurtain.name}</h3>
            <p className="text-sm text-gray-300">
              {dimensions?.width} x {dimensions?.height} {dimensions?.unit} • ${calculatePrice()}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setLighting(lighting === 'day' ? 'night' : 'day')}
              className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
              title={`Switch to ${lighting === 'day' ? 'night' : 'day'} mode`}
            >
              {lighting === 'day' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <button
              onClick={() => setViewMode(viewMode === 'realistic' ? 'technical' : 'realistic')}
              className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
              title="Toggle view mode"
            >
              <Eye size={20} />
            </button>

            <button
              onClick={() => setFullscreen(!fullscreen)}
              className="p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition shadow-lg border border-gray-600"
              title="Toggle fullscreen"
            >
              <Maximize2 size={20} />
            </button>

            <button
              onClick={onSave}
              className="flex items-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition shadow-lg font-semibold"
            >
              <Save size={20} /> Save
            </button>

            <button
              onClick={exportVisualization}
              className="flex items-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition shadow-lg font-semibold"
            >
              <Download size={20} /> Export
            </button>
          </div>
        </div>
      </div>

      {/* Visualization Container - WINDOW BACKGROUND ONLY */}
      <div 
        className={`relative ${fullscreen ? 'h-screen' : 'h-[600px] lg:h-[700px]'} bg-gray-900 rounded-b-2xl overflow-hidden shadow-2xl border border-gray-700 border-t-0`}
      >
        {/* Window Background - This IS the window, not a room with windows */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-500"
          style={{
            backgroundImage: `url(${background.image})`,
            filter: lighting === 'night' ? 'brightness(0.5) saturate(0.8)' : 'brightness(1)',
          }}
        >
          {/* Night Mode Overlay */}
          {lighting === 'night' && (
            <div className="absolute inset-0 bg-gradient-to-b from-blue-900 via-blue-900 to-indigo-900 bg-opacity-40"></div>
          )}
        </div>

        {/* Curtain Layer - Overlays directly on window */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div 
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Curtain Rod - Full Width Realistic */}
            <div 
              className="absolute top-4 left-0 right-0 h-4 rounded-full shadow-2xl z-30"
              style={{ 
                backgroundColor: windowFrame.color,
                boxShadow: `0 6px 25px rgba(0,0,0,0.6), inset 0 3px 6px rgba(255,255,255,0.3), inset 0 -2px 4px rgba(0,0,0,0.3)`,
                background: `linear-gradient(to bottom, ${windowFrame.borderColor} 0%, ${windowFrame.color} 50%, ${windowFrame.borderColor} 100%)`
              }}
            >
              {/* Rod Finials (decorative ends) */}
              <div 
                className="absolute -left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full shadow-2xl"
                style={{ 
                  backgroundColor: windowFrame.color,
                  background: `radial-gradient(circle at 30% 30%, ${windowFrame.borderColor}, ${windowFrame.color})`,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.5), inset 2px 2px 4px rgba(255,255,255,0.3)'
                }}
              ></div>
              <div 
                className="absolute -right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full shadow-2xl"
                style={{ 
                  backgroundColor: windowFrame.color,
                  background: `radial-gradient(circle at 30% 30%, ${windowFrame.borderColor}, ${windowFrame.color})`,
                  boxShadow: '0 4px 15px rgba(0,0,0,0.5), inset 2px 2px 4px rgba(255,255,255,0.3)'
                }}
              ></div>
              
              {/* Curtain Rings - More Realistic */}
              {[0, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 100].map((pos, i) => (
                <div
                  key={i}
                  className="absolute top-0 w-3 h-6 rounded-sm opacity-80"
                  style={{ 
                    left: `${pos}%`,
                    backgroundColor: windowFrame.borderColor,
                    transform: 'translateX(-50%) translateY(-2px)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.4), inset 1px 1px 2px rgba(255,255,255,0.2)',
                    background: `linear-gradient(to right, ${windowFrame.borderColor} 0%, ${windowFrame.color} 50%, ${windowFrame.borderColor} 100%)`
                  }}
                >
                  {/* Ring hole */}
                  <div 
                    className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
                  ></div>
                </div>
              ))}

              {/* Rod Highlights */}
              <div 
                className="absolute top-0 left-0 right-0 h-1 rounded-full"
                style={{
                  background: 'linear-gradient(to right, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)'
                }}
              ></div>
            </div>

            {/* Left Curtain Panel - REALISTIC VERSION */}
            <div 
              className="absolute top-6 left-0 bottom-0 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
              style={{
                width: `${50 - (curtainOpen / 2)}%`,
                backgroundColor: selectedCurtain.color,
                transform: 'translateZ(0)',
              }}
            >
              {/* Base Fabric Color with Gradient for Depth */}
              <div 
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to right, ${selectedCurtain.secondaryColor} 0%, ${selectedCurtain.color} 20%, ${selectedCurtain.color} 80%, ${selectedCurtain.secondaryColor} 100%)`
                }}
              ></div>

              {/* Realistic Fabric Texture Overlay */}
              <div 
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage: `url(${selectedCurtain.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  mixBlendMode: 'multiply'
                }}
              ></div>

              {/* Deep Shadows on Left Edge (attached to wall) */}
              <div 
                className="absolute top-0 bottom-0 left-0 w-16"
                style={{
                  background: 'linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
                }}
              ></div>

              {/* Deep Shadows on Right Edge (fabric thickness) */}
              <div 
                className="absolute top-0 bottom-0 right-0 w-12"
                style={{
                  background: 'linear-gradient(to left, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                }}
              ></div>

              {/* Top Shadow from Rod */}
              <div 
                className="absolute top-0 left-0 right-0 h-20"
                style={{
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                }}
              ></div>

              {/* Bottom Natural Fabric Gather */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-24"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)'
                }}
              ></div>

              {/* Realistic Vertical Folds - More Pronounced */}
              {[5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82, 89, 95].map((pos, i) => (
                <div
                  key={i}
                  className="absolute top-0 bottom-0"
                  style={{ 
                    left: `${pos}%`,
                    width: '3px',
                    background: i % 2 === 0 
                      ? 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.2) 100%)'
                      : 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 50%, rgba(255,255,255,0.1) 100%)',
                    boxShadow: i % 2 === 0 
                      ? '2px 0 4px rgba(0,0,0,0.3), -1px 0 2px rgba(255,255,255,0.1)'
                      : '-2px 0 4px rgba(0,0,0,0.3), 1px 0 2px rgba(255,255,255,0.1)'
                  }}
                ></div>
              ))}

              {/* Subtle Waves/Curves in Fabric */}
              {[15, 35, 55, 75].map((pos, i) => (
                <div
                  key={`wave-${i}`}
                  className="absolute top-0 bottom-0"
                  style={{
                    left: `${pos}%`,
                    width: '20%',
                    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 70%)',
                    transform: 'translateX(-50%)'
                  }}
                ></div>
              ))}

              {/* Fabric Sheen Effect (for Velvet/Silk/Satin) */}
              {(selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' || selectedCurtain.type === 'Satin') && (
                <>
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.15) 100%)',
                      mixBlendMode: 'overlay'
                    }}
                  ></div>
                  <div 
                    className="absolute top-0 left-1/4 w-1/3 h-full"
                    style={{
                      background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, transparent 60%)',
                      mixBlendMode: 'soft-light'
                    }}
                  ></div>
                </>
              )}

              {/* Light Fabric Transparency Effect (for Sheer) */}
              {selectedCurtain.type === 'Sheer' && (
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to right, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.4) 100%)',
                    mixBlendMode: 'screen'
                  }}
                ></div>
              )}

              {/* Heavy Fabric Texture (for Blackout) */}
              {selectedCurtain.type === 'Blackout' && (
                <div 
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
                  }}
                ></div>
              )}

              {/* Ambient Occlusion - Overall Depth */}
              <div 
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse at 70% 50%, transparent 0%, rgba(0,0,0,0.15) 100%)',
                  mixBlendMode: 'multiply'
                }}
              ></div>
            </div>

            {/* Right Curtain Panel - REALISTIC VERSION */}
            <div 
              className="absolute top-6 right-0 bottom-0 transition-all duration-700 ease-in-out shadow-2xl z-20 overflow-hidden"
              style={{
                width: `${50 - (curtainOpen / 2)}%`,
                backgroundColor: selectedCurtain.color,
                transform: 'translateZ(0)',
              }}
            >
              {/* Base Fabric Color with Gradient for Depth */}
              <div 
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to left, ${selectedCurtain.secondaryColor} 0%, ${selectedCurtain.color} 20%, ${selectedCurtain.color} 80%, ${selectedCurtain.secondaryColor} 100%)`
                }}
              ></div>

              {/* Realistic Fabric Texture Overlay */}
              <div 
                className="absolute inset-0 opacity-50"
                style={{
                  backgroundImage: `url(${selectedCurtain.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  mixBlendMode: 'multiply'
                }}
              ></div>

              {/* Deep Shadows on Right Edge (attached to wall) */}
              <div 
                className="absolute top-0 bottom-0 right-0 w-16"
                style={{
                  background: 'linear-gradient(to left, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)'
                }}
              ></div>

              {/* Deep Shadows on Left Edge (fabric thickness) */}
              <div 
                className="absolute top-0 bottom-0 left-0 w-12"
                style={{
                  background: 'linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                }}
              ></div>

              {/* Top Shadow from Rod */}
              <div 
                className="absolute top-0 left-0 right-0 h-20"
                style={{
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                }}
              ></div>

              {/* Bottom Natural Fabric Gather */}
              <div 
                className="absolute bottom-0 left-0 right-0 h-24"
                style={{
                  background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)'
                }}
              ></div>

              {/* Realistic Vertical Folds - More Pronounced */}
              {[5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82, 89, 95].map((pos, i) => (
                <div
                  key={i}
                  className="absolute top-0 bottom-0"
                  style={{ 
                    left: `${pos}%`,
                    width: '3px',
                    background: i % 2 === 0 
                      ? 'linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.08) 50%, rgba(0,0,0,0.2) 100%)'
                      : 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.15) 50%, rgba(255,255,255,0.1) 100%)',
                    boxShadow: i % 2 === 0 
                      ? '-2px 0 4px rgba(0,0,0,0.3), 1px 0 2px rgba(255,255,255,0.1)'
                      : '2px 0 4px rgba(0,0,0,0.3), -1px 0 2px rgba(255,255,255,0.1)'
                  }}
                ></div>
              ))}

              {/* Subtle Waves/Curves in Fabric */}
              {[25, 45, 65, 85].map((pos, i) => (
                <div
                  key={`wave-${i}`}
                  className="absolute top-0 bottom-0"
                  style={{
                    left: `${pos}%`,
                    width: '20%',
                    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 70%)',
                    transform: 'translateX(-50%)'
                  }}
                ></div>
              ))}

              {/* Fabric Sheen Effect (for Velvet/Silk/Satin) */}
              {(selectedCurtain.type === 'Velvet' || selectedCurtain.type === 'Silk' || selectedCurtain.type === 'Satin') && (
                <>
                  <div 
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(-135deg, rgba(255,255,255,0.25) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.15) 100%)',
                      mixBlendMode: 'overlay'
                    }}
                  ></div>
                  <div 
                    className="absolute top-0 right-1/4 w-1/3 h-full"
                    style={{
                      background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, transparent 60%)',
                      mixBlendMode: 'soft-light'
                    }}
                  ></div>
                </>
              )}

              {/* Light Fabric Transparency Effect (for Sheer) */}
              {selectedCurtain.type === 'Sheer' && (
                <div 
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to left, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.4) 100%)',
                    mixBlendMode: 'screen'
                  }}
                ></div>
              )}

              {/* Heavy Fabric Texture (for Blackout) */}
              {selectedCurtain.type === 'Blackout' && (
                <div 
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
                  }}
                ></div>
              )}

              {/* Ambient Occlusion - Overall Depth */}
              <div 
                className="absolute inset-0"
                style={{
                  background: 'radial-gradient(ellipse at 30% 50%, transparent 0%, rgba(0,0,0,0.15) 100%)',
                  mixBlendMode: 'multiply'
                }}
              ></div>
            </div>

            {/* Technical View Overlay */}
            {viewMode === 'technical' && (
              <div className="absolute bottom-8 left-8 right-8 bg-gray-900 bg-opacity-95 backdrop-blur-sm p-4 rounded-lg border border-gray-600 z-40">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Material</p>
                    <p className="text-white font-semibold">{selectedCurtain.type}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Opacity</p>
                    <p className="text-white font-semibold">{Math.round(selectedCurtain.opacity * 100)}%</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Weight</p>
                    <p className="text-white font-semibold capitalize">{selectedCurtain.texture}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Pattern</p>
                    <p className="text-white font-semibold capitalize">{selectedCurtain.pattern}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Badge */}
        <div className="absolute top-6 left-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-4 shadow-2xl border border-gray-700 z-50">
          <div className="flex items-center gap-3 mb-2">
            <div 
              className="w-12 h-12 rounded-lg shadow-lg border-2"
              style={{ 
                backgroundColor: selectedCurtain.color,
                borderColor: selectedCurtain.secondaryColor 
              }}
            ></div>
            <div>
              <h4 className="font-bold text-white text-sm">{selectedCurtain.name}</h4>
              <p className="text-xs text-gray-400">{selectedCurtain.type}</p>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-300">
            <p>Window: {dimensions?.width} x {dimensions?.height} {dimensions?.unit}</p>
            <p className="text-green-400 font-semibold">Price: ${calculatePrice()}</p>
          </div>
        </div>

        {/* Window Background Info */}
        <div className="absolute top-6 right-6 bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-xl p-3 shadow-2xl border border-gray-700 z-50">
          <p className="text-xs text-gray-400">Window Style</p>
          <p className="text-sm font-semibold text-white">{background.name}</p>
          <p className="text-xs text-gray-500">{background.category}</p>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-b-2xl p-6 border border-gray-700 border-t-0 mt-[-1px]">
        {/* Curtain Position Slider */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-300">Curtain Opening</span>
            <span className="text-sm text-blue-400 font-semibold">{curtainOpen}% open</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={curtainOpen}
            onChange={(e) => {
              setAutoPlay(false);
              setCurtainOpen(parseFloat(e.target.value));
            }}
            className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
            style={{
              background: `linear-gradient(to right, #3B82F6 0%, #3B82F6 ${curtainOpen}%, #374151 ${curtainOpen}%, #374151 100%)`
            }}
            disabled={isAnimating}
          />
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={closeCurtain}
            disabled={isAnimating || curtainOpen === 0}
            className="px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Close Curtain
          </button>

          <button
            onClick={openCurtain}
            disabled={isAnimating || curtainOpen === 100}
            className="px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Open Curtain
          </button>

          <button
            onClick={resetCurtain}
            className="px-6 py-4 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} /> Reset
          </button>

          <button
            onClick={() => setAutoPlay(!autoPlay)}
            className={`px-6 py-4 rounded-lg font-semibold transition shadow-lg flex items-center justify-center gap-2 ${
              autoPlay 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-purple-600 hover:bg-purple-700 text-white'
            }`}
          >
            {autoPlay ? (
              <><Pause size={20} /> Stop</>
            ) : (
              <><Play size={20} /> Auto</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}