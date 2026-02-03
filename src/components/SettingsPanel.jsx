// import React, { useState } from 'react';
// import { X, Image, FrameIcon, Sun } from 'lucide-react';
// import { BACKGROUNDS, WINDOW_FRAMES } from '../data/catalogData';

// export default function SettingsPanel({ 
//   background, 
//   setBackground, 
//   windowFrame, 
//   setWindowFrame,
//   lighting,
//   setLighting,
//   onClose 
// }) {
//   const [activeTab, setActiveTab] = useState('backgrounds');
//   const [categoryFilter, setCategoryFilter] = useState('all');

//   const categories = ['all', ...new Set(BACKGROUNDS.map(bg => bg.category))];
//   const filteredBackgrounds = categoryFilter === 'all' 
//     ? BACKGROUNDS 
//     : BACKGROUNDS.filter(bg => bg.category === categoryFilter);

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//       <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-3xl font-bold text-white">Customization Settings</h2>
//               <p className="text-gray-400 mt-1">Personalize your visualization</p>
//             </div>
//             <button
//               onClick={onClose}
//               className="p-3 hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-white"
//             >
//               <X size={28} />
//             </button>
//           </div>

//           {/* Tabs */}
//           <div className="flex gap-2 mt-6">
//             <button
//               onClick={() => setActiveTab('backgrounds')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'backgrounds'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Image size={20} />
//               Backgrounds
//             </button>
//             <button
//               onClick={() => setActiveTab('frames')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'frames'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <FrameIcon size={20} />
//               Window Frames
//             </button>
//             <button
//               onClick={() => setActiveTab('lighting')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'lighting'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Sun size={20} />
//               Lighting
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
//           {/* Backgrounds Tab */}
//           {activeTab === 'backgrounds' && (
//             <div>
//               {/* Category Filter */}
//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-300 mb-3">Room Category</label>
//                 <div className="flex flex-wrap gap-2">
//                   {categories.map(cat => (
//                     <button
//                       key={cat}
//                       onClick={() => setCategoryFilter(cat)}
//                       className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
//                         categoryFilter === cat
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Background Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                 {filteredBackgrounds.map(bg => (
//                   <div
//                     key={bg.id}
//                     onClick={() => setBackground(bg)}
//                     className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
//                       background.id === bg.id
//                         ? 'ring-4 ring-blue-500 scale-105 shadow-2xl'
//                         : 'hover:ring-2 hover:ring-blue-400 hover:scale-102 shadow-lg'
//                     }`}
//                   >
//                     <div className="relative aspect-video">
//                       <img 
//                         src={bg.image} 
//                         alt={bg.name} 
//                         className="w-full h-full object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity"></div>
                      
//                       {background.id === bg.id && (
//                         <div className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                           Selected
//                         </div>
//                       )}
//                     </div>
//                     <div className="p-3 bg-gray-700">
//                       <p className="font-semibold text-white text-sm">{bg.name}</p>
//                       <p className="text-xs text-gray-400">{bg.category}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Window Frames Tab */}
//           {activeTab === 'frames' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-4">Choose Window Frame Style</h3>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                 {WINDOW_FRAMES.map(frame => (
//                   <div
//                     key={frame.id}
//                     onClick={() => setWindowFrame(frame)}
//                     className={`group cursor-pointer rounded-xl border-4 p-4 transition-all duration-300 ${
//                       windowFrame.id === frame.id
//                         ? 'border-blue-500 bg-blue-900 bg-opacity-30 scale-105 shadow-2xl'
//                         : 'border-gray-600 bg-gray-700 hover:border-blue-400 hover:scale-102'
//                     }`}
//                   >
//                     {/* Frame Preview */}
//                     <div 
//                       className="w-full h-24 rounded-lg mb-3 relative overflow-hidden shadow-inner"
//                       style={{ 
//                         borderWidth: `${frame.thickness}px`,
//                         borderColor: frame.color,
//                         backgroundColor: 'rgba(255,255,255,0.1)'
//                       }}
//                     >
//                       {/* Window Panes */}
//                       <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                       </div>

//                       {/* Mullion */}
//                       <div 
//                         className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
//                         style={{ 
//                           width: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>
//                       <div 
//                         className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
//                         style={{ 
//                           height: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>

//                       {windowFrame.id === frame.id && (
//                         <div className="absolute top-1 right-1 bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
//                           ✓
//                         </div>
//                       )}
//                     </div>

//                     {/* Frame Info */}
//                     <div>
//                       <p className="font-semibold text-white text-sm text-center mb-1">
//                         {frame.name}
//                       </p>
//                       <p className="text-xs text-gray-400 text-center capitalize">
//                         {frame.style}
//                       </p>
//                       <div className="flex items-center justify-center gap-2 mt-2">
//                         <div 
//                           className="w-6 h-6 rounded border-2 border-gray-600"
//                           style={{ backgroundColor: frame.color }}
//                         ></div>
//                         <span className="text-xs text-gray-400">{frame.thickness}px</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Frame Style Info */}
//               <div className="mt-6 bg-gray-900 bg-opacity-50 rounded-lg p-4 border border-gray-700">
//                 <h4 className="font-semibold text-white mb-2">Selected Frame: {windowFrame.name}</h4>
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div>
//                     <p className="text-gray-400">Style</p>
//                     <p className="text-white font-semibold capitalize">{windowFrame.style}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Border Thickness</p>
//                     <p className="text-white font-semibold">{windowFrame.thickness}px</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Lighting Tab */}
//           {activeTab === 'lighting' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-6">Lighting Preferences</h3>
              
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 {/* Day Mode */}
//                 <div
//                   onClick={() => setLighting('day')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'day'
//                       ? 'bg-gradient-to-br from-yellow-500 to-orange-500 ring-4 ring-yellow-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'day' ? 'bg-white bg-opacity-30' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'day' ? 'text-white' : 'text-yellow-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Day Mode</h4>
//                       <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-400'}`}>
//                         Bright & Natural
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-300'}`}>
//                     See your curtains in natural daylight conditions with bright, vibrant colors.
//                   </p>
//                   {lighting === 'day' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Night Mode */}
//                 <div
//                   onClick={() => setLighting('night')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'night'
//                       ? 'bg-gradient-to-br from-blue-900 to-purple-900 ring-4 ring-blue-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'night' ? 'bg-white bg-opacity-20' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'night' ? 'text-blue-200' : 'text-blue-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Night Mode</h4>
//                       <p className={`text-sm ${lighting === 'night' ? 'text-blue-200' : 'text-gray-400'}`}>
//                         Ambient & Cozy
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'night' ? 'text-blue-100' : 'text-gray-300'}`}>
//                     Preview how your curtains look in evening lighting with softer, dimmer ambiance.
//                   </p>
//                   {lighting === 'night' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Lighting Tips */}
//               <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-200 mb-2">💡 Lighting Tips</h4>
//                 <ul className="text-sm text-blue-100 space-y-1">
//                   <li>• Day mode shows true colors and fabric details</li>
//                   <li>• Night mode helps visualize room ambiance</li>
//                   <li>• Switch between modes to see full versatility</li>
//                 </ul>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 bg-gray-900">
//           <button
//             onClick={onClose}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition shadow-lg"
//           >
//             Apply Settings
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }









// import React, { useState } from 'react';
// import { X, Image, FrameIcon, Sun } from 'lucide-react';
// import { BACKGROUNDS, WINDOW_FRAMES } from '../data/Catalogdata';

// export default function SettingsPanel({ 
//   background, 
//   setBackground, 
//   windowFrame, 
//   setWindowFrame,
//   lighting,
//   setLighting,
//   onClose 
// }) {
//   const [activeTab, setActiveTab] = useState('backgrounds');
//   const [categoryFilter, setCategoryFilter] = useState('all');

//   const categories = ['all', ...new Set(BACKGROUNDS.map(bg => bg.category))];
//   const filteredBackgrounds = categoryFilter === 'all' 
//     ? BACKGROUNDS 
//     : BACKGROUNDS.filter(bg => bg.category === categoryFilter);

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//       <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-3xl font-bold text-white">Customization Settings</h2>
//               <p className="text-gray-400 mt-1">Personalize your visualization</p>
//             </div>
//             <button
//               onClick={onClose}
//               className="p-3 hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-white"
//             >
//               <X size={28} />
//             </button>
//           </div>

//           {/* Tabs */}
//           <div className="flex gap-2 mt-6">
//             <button
//               onClick={() => setActiveTab('backgrounds')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'backgrounds'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Image size={20} />
//               Backgrounds
//             </button>
//             <button
//               onClick={() => setActiveTab('frames')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'frames'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <FrameIcon size={20} />
//               Window Frames
//             </button>
//             <button
//               onClick={() => setActiveTab('lighting')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'lighting'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Sun size={20} />
//               Lighting
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
//           {/* Backgrounds Tab */}
//           {activeTab === 'backgrounds' && (
//             <div>
//               {/* Category Filter */}
//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-300 mb-3">Window Style Category</label>
//                 <div className="flex flex-wrap gap-2">
//                   {categories.map(cat => (
//                     <button
//                       key={cat}
//                       onClick={() => setCategoryFilter(cat)}
//                       className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
//                         categoryFilter === cat
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Background Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                 {filteredBackgrounds.map(bg => (
//                   <div
//                     key={bg.id}
//                     onClick={() => setBackground(bg)}
//                     className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
//                       background.id === bg.id
//                         ? 'ring-4 ring-blue-500 scale-105 shadow-2xl'
//                         : 'hover:ring-2 hover:ring-blue-400 hover:scale-102 shadow-lg'
//                     }`}
//                   >
//                     <div className="relative aspect-video">
//                       <img 
//                         src={bg.image} 
//                         alt={bg.name} 
//                         className="w-full h-full object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity"></div>
                      
//                       {background.id === bg.id && (
//                         <div className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                           Selected
//                         </div>
//                       )}
//                     </div>
//                     <div className="p-3 bg-gray-700">
//                       <p className="font-semibold text-white text-sm mb-1">{bg.name}</p>
//                       <p className="text-xs text-gray-400">{bg.category}</p>
//                       {bg.description && (
//                         <p className="text-xs text-gray-500 mt-1">{bg.description}</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Info Box */}
//               <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-200 mb-2">💡 Window Backgrounds</h4>
//                 <p className="text-sm text-blue-100">
//                   These are actual window images. Your curtain will overlay directly on the window for realistic visualization.
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Window Frames Tab */}
//           {activeTab === 'frames' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-4">Choose Window Frame Style</h3>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                 {WINDOW_FRAMES.map(frame => (
//                   <div
//                     key={frame.id}
//                     onClick={() => setWindowFrame(frame)}
//                     className={`group cursor-pointer rounded-xl border-4 p-4 transition-all duration-300 ${
//                       windowFrame.id === frame.id
//                         ? 'border-blue-500 bg-blue-900 bg-opacity-30 scale-105 shadow-2xl'
//                         : 'border-gray-600 bg-gray-700 hover:border-blue-400 hover:scale-102'
//                     }`}
//                   >
//                     {/* Frame Preview */}
//                     <div 
//                       className="w-full h-24 rounded-lg mb-3 relative overflow-hidden shadow-inner"
//                       style={{ 
//                         borderWidth: `${frame.thickness}px`,
//                         borderColor: frame.color,
//                         backgroundColor: 'rgba(255,255,255,0.1)'
//                       }}
//                     >
//                       {/* Window Panes */}
//                       <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                       </div>

//                       {/* Mullion */}
//                       <div 
//                         className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
//                         style={{ 
//                           width: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>
//                       <div 
//                         className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
//                         style={{ 
//                           height: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>

//                       {windowFrame.id === frame.id && (
//                         <div className="absolute top-1 right-1 bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
//                           ✓
//                         </div>
//                       )}
//                     </div>

//                     {/* Frame Info */}
//                     <div>
//                       <p className="font-semibold text-white text-sm text-center mb-1">
//                         {frame.name}
//                       </p>
//                       <p className="text-xs text-gray-400 text-center capitalize">
//                         {frame.style}
//                       </p>
//                       <div className="flex items-center justify-center gap-2 mt-2">
//                         <div 
//                           className="w-6 h-6 rounded border-2 border-gray-600"
//                           style={{ backgroundColor: frame.color }}
//                         ></div>
//                         <span className="text-xs text-gray-400">{frame.thickness}px</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Frame Style Info */}
//               <div className="mt-6 bg-gray-900 bg-opacity-50 rounded-lg p-4 border border-gray-700">
//                 <h4 className="font-semibold text-white mb-2">Selected Frame: {windowFrame.name}</h4>
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div>
//                     <p className="text-gray-400">Style</p>
//                     <p className="text-white font-semibold capitalize">{windowFrame.style}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Border Thickness</p>
//                     <p className="text-white font-semibold">{windowFrame.thickness}px</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Lighting Tab */}
//           {activeTab === 'lighting' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-6">Lighting Preferences</h3>
              
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 {/* Day Mode */}
//                 <div
//                   onClick={() => setLighting('day')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'day'
//                       ? 'bg-gradient-to-br from-yellow-500 to-orange-500 ring-4 ring-yellow-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'day' ? 'bg-white bg-opacity-30' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'day' ? 'text-white' : 'text-yellow-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Day Mode</h4>
//                       <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-400'}`}>
//                         Bright & Natural
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-300'}`}>
//                     See your curtains in natural daylight conditions with bright, vibrant colors.
//                   </p>
//                   {lighting === 'day' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Night Mode */}
//                 <div
//                   onClick={() => setLighting('night')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'night'
//                       ? 'bg-gradient-to-br from-blue-900 to-purple-900 ring-4 ring-blue-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'night' ? 'bg-white bg-opacity-20' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'night' ? 'text-blue-200' : 'text-blue-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Night Mode</h4>
//                       <p className={`text-sm ${lighting === 'night' ? 'text-blue-200' : 'text-gray-400'}`}>
//                         Ambient & Cozy
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'night' ? 'text-blue-100' : 'text-gray-300'}`}>
//                     Preview how your curtains look in evening lighting with softer, dimmer ambiance.
//                   </p>
//                   {lighting === 'night' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Lighting Tips */}
//               <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-200 mb-2">💡 Lighting Tips</h4>
//                 <ul className="text-sm text-blue-100 space-y-1">
//                   <li>• Day mode shows true colors and fabric details</li>
//                   <li>• Night mode helps visualize room ambiance</li>
//                   <li>• Switch between modes to see full versatility</li>
//                 </ul>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 bg-gray-900">
//           <button
//             onClick={onClose}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition shadow-lg"
//           >
//             Apply Settings
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }












// import React, { useState } from 'react';
// import { X, Image, FrameIcon, Sun } from 'lucide-react';
// import { BACKGROUNDS, WINDOW_FRAMES } from '../data/Catalogdata';

// export default function SettingsPanel({ 
//   background, 
//   setBackground, 
//   windowFrame, 
//   setWindowFrame,
//   lighting,
//   setLighting,
//   onClose 
// }) {
//   const [activeTab, setActiveTab] = useState('backgrounds');
//   const [categoryFilter, setCategoryFilter] = useState('all');

//   const categories = ['all', ...new Set(BACKGROUNDS.map(bg => bg.category))];
//   const filteredBackgrounds = categoryFilter === 'all' 
//     ? BACKGROUNDS 
//     : BACKGROUNDS.filter(bg => bg.category === categoryFilter);

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
//       <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
//         {/* Header */}
//         <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
//           <div className="flex items-center justify-between">
//             <div>
//               <h2 className="text-3xl font-bold text-white">Customization Settings</h2>
//               <p className="text-gray-400 mt-1">Personalize your visualization</p>
//             </div>
//             <button
//               onClick={onClose}
//               className="p-3 hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-white"
//             >
//               <X size={28} />
//             </button>
//           </div>

//           {/* Tabs */}
//           <div className="flex gap-2 mt-6">
//             <button
//               onClick={() => setActiveTab('backgrounds')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'backgrounds'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Image size={20} />
//               Backgrounds
//             </button>
//             <button
//               onClick={() => setActiveTab('frames')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'frames'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <FrameIcon size={20} />
//               Window Frames
//             </button>
//             <button
//               onClick={() => setActiveTab('lighting')}
//               className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
//                 activeTab === 'lighting'
//                   ? 'bg-blue-600 text-white shadow-lg'
//                   : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//               }`}
//             >
//               <Sun size={20} />
//               Lighting
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
//           {/* Backgrounds Tab */}
//           {activeTab === 'backgrounds' && (
//             <div>
//               {/* Category Filter */}
//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-300 mb-3">Window Style Category</label>
//                 <div className="flex flex-wrap gap-2">
//                   {categories.map(cat => (
//                     <button
//                       key={cat}
//                       onClick={() => setCategoryFilter(cat)}
//                       className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
//                         categoryFilter === cat
//                           ? 'bg-blue-600 text-white'
//                           : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
//                       }`}
//                     >
//                       {cat}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Background Grid */}
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
//                 {filteredBackgrounds.map(bg => (
//                   <div
//                     key={bg.id}
//                     onClick={() => setBackground(bg)}
//                     className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
//                       background.id === bg.id
//                         ? 'ring-4 ring-blue-500 scale-105 shadow-2xl'
//                         : 'hover:ring-2 hover:ring-blue-400 hover:scale-102 shadow-lg'
//                     }`}
//                   >
//                     <div className="relative aspect-video">
//                       <img 
//                         src={bg.image} 
//                         alt={bg.name} 
//                         className="w-full h-full object-cover"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity"></div>
                      
//                       {background.id === bg.id && (
//                         <div className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
//                           Selected
//                         </div>
//                       )}
//                     </div>
//                     <div className="p-3 bg-gray-700">
//                       <p className="font-semibold text-white text-sm mb-1">{bg.name}</p>
//                       <p className="text-xs text-gray-400">{bg.category}</p>
//                       {bg.description && (
//                         <p className="text-xs text-gray-500 mt-1">{bg.description}</p>
//                       )}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Info Box */}
//               <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-200 mb-2">🪟 Window View Backgrounds</h4>
//                 <p className="text-sm text-blue-100">
//                   These are natural outdoor views you'd see through a window. Select the view that matches your customer's location or preference.
//                 </p>
//                 <p className="text-xs text-blue-200 mt-2">
//                   ✓ Urban: City skyline views<br/>
//                   ✓ Nature: Gardens, forests, beaches, lakes<br/>
//                   ✓ Sky: Sunset and sky views
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Window Frames Tab */}
//           {activeTab === 'frames' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-4">Choose Window Frame Style</h3>
//               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                 {WINDOW_FRAMES.map(frame => (
//                   <div
//                     key={frame.id}
//                     onClick={() => setWindowFrame(frame)}
//                     className={`group cursor-pointer rounded-xl border-4 p-4 transition-all duration-300 ${
//                       windowFrame.id === frame.id
//                         ? 'border-blue-500 bg-blue-900 bg-opacity-30 scale-105 shadow-2xl'
//                         : 'border-gray-600 bg-gray-700 hover:border-blue-400 hover:scale-102'
//                     }`}
//                   >
//                     {/* Frame Preview */}
//                     <div 
//                       className="w-full h-24 rounded-lg mb-3 relative overflow-hidden shadow-inner"
//                       style={{ 
//                         borderWidth: `${frame.thickness}px`,
//                         borderColor: frame.color,
//                         backgroundColor: 'rgba(255,255,255,0.1)'
//                       }}
//                     >
//                       {/* Window Panes */}
//                       <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                         <div className="bg-white bg-opacity-20 rounded"></div>
//                       </div>

//                       {/* Mullion */}
//                       <div 
//                         className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
//                         style={{ 
//                           width: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>
//                       <div 
//                         className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
//                         style={{ 
//                           height: `${frame.thickness}px`,
//                           backgroundColor: frame.color 
//                         }}
//                       ></div>

//                       {windowFrame.id === frame.id && (
//                         <div className="absolute top-1 right-1 bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
//                           ✓
//                         </div>
//                       )}
//                     </div>

//                     {/* Frame Info */}
//                     <div>
//                       <p className="font-semibold text-white text-sm text-center mb-1">
//                         {frame.name}
//                       </p>
//                       <p className="text-xs text-gray-400 text-center capitalize">
//                         {frame.style}
//                       </p>
//                       <div className="flex items-center justify-center gap-2 mt-2">
//                         <div 
//                           className="w-6 h-6 rounded border-2 border-gray-600"
//                           style={{ backgroundColor: frame.color }}
//                         ></div>
//                         <span className="text-xs text-gray-400">{frame.thickness}px</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Frame Style Info */}
//               <div className="mt-6 bg-gray-900 bg-opacity-50 rounded-lg p-4 border border-gray-700">
//                 <h4 className="font-semibold text-white mb-2">Selected Frame: {windowFrame.name}</h4>
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div>
//                     <p className="text-gray-400">Style</p>
//                     <p className="text-white font-semibold capitalize">{windowFrame.style}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-400">Border Thickness</p>
//                     <p className="text-white font-semibold">{windowFrame.thickness}px</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Lighting Tab */}
//           {activeTab === 'lighting' && (
//             <div>
//               <h3 className="text-xl font-bold text-white mb-6">Lighting Preferences</h3>
              
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//                 {/* Day Mode */}
//                 <div
//                   onClick={() => setLighting('day')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'day'
//                       ? 'bg-gradient-to-br from-yellow-500 to-orange-500 ring-4 ring-yellow-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'day' ? 'bg-white bg-opacity-30' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'day' ? 'text-white' : 'text-yellow-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Day Mode</h4>
//                       <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-400'}`}>
//                         Bright & Natural
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-300'}`}>
//                     See your curtains in natural daylight conditions with bright, vibrant colors.
//                   </p>
//                   {lighting === 'day' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Night Mode */}
//                 <div
//                   onClick={() => setLighting('night')}
//                   className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
//                     lighting === 'night'
//                       ? 'bg-gradient-to-br from-blue-900 to-purple-900 ring-4 ring-blue-400 scale-105 shadow-2xl'
//                       : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
//                   }`}
//                 >
//                   <div className="flex items-center gap-4 mb-4">
//                     <div className={`p-4 rounded-full ${
//                       lighting === 'night' ? 'bg-white bg-opacity-20' : 'bg-gray-600'
//                     }`}>
//                       <Sun size={32} className={lighting === 'night' ? 'text-blue-200' : 'text-blue-400'} />
//                     </div>
//                     <div>
//                       <h4 className="text-2xl font-bold text-white">Night Mode</h4>
//                       <p className={`text-sm ${lighting === 'night' ? 'text-blue-200' : 'text-gray-400'}`}>
//                         Ambient & Cozy
//                       </p>
//                     </div>
//                   </div>
//                   <p className={`text-sm ${lighting === 'night' ? 'text-blue-100' : 'text-gray-300'}`}>
//                     Preview how your curtains look in evening lighting with softer, dimmer ambiance.
//                   </p>
//                   {lighting === 'night' && (
//                     <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
//                       <span className="text-white font-bold text-sm">✓ Currently Active</span>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Lighting Tips */}
//               <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
//                 <h4 className="font-semibold text-blue-200 mb-2">💡 Lighting Tips</h4>
//                 <ul className="text-sm text-blue-100 space-y-1">
//                   <li>• Day mode shows true colors and fabric details</li>
//                   <li>• Night mode helps visualize room ambiance</li>
//                   <li>• Switch between modes to see full versatility</li>
//                 </ul>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t border-gray-700 bg-gray-900">
//           <button
//             onClick={onClose}
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition shadow-lg"
//           >
//             Apply Settings
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }










import React, { useState } from 'react';
import { X, Image, FrameIcon, Sun } from 'lucide-react';
import { BACKGROUNDS, WINDOW_FRAMES } from '../data/Catalogdata';

export default function SettingsPanel({ 
  background, 
  setBackground, 
  windowFrame, 
  setWindowFrame,
  lighting,
  setLighting,
  onClose 
}) {
  const [activeTab, setActiveTab] = useState('backgrounds');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const categories = ['all', ...new Set(BACKGROUNDS.map(bg => bg.category))];
  const filteredBackgrounds = categoryFilter === 'all' 
    ? BACKGROUNDS 
    : BACKGROUNDS.filter(bg => bg.category === categoryFilter);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-gray-800 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
        {/* Header */}
        <div className="p-6 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white">Customization Settings</h2>
              <p className="text-gray-400 mt-1">Personalize your visualization</p>
            </div>
            <button
              onClick={onClose}
              className="p-3 hover:bg-gray-700 rounded-lg transition text-gray-400 hover:text-white"
            >
              <X size={28} />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6">
            <button
              onClick={() => setActiveTab('backgrounds')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                activeTab === 'backgrounds'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Image size={20} />
              Backgrounds
            </button>
            <button
              onClick={() => setActiveTab('frames')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                activeTab === 'frames'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <FrameIcon size={20} />
              Window Frames
            </button>
            <button
              onClick={() => setActiveTab('lighting')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                activeTab === 'lighting'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <Sun size={20} />
              Lighting
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {/* Backgrounds Tab */}
          {activeTab === 'backgrounds' && (
            <div>
              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">Window Style Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-4 py-2 rounded-lg font-medium transition capitalize ${
                        categoryFilter === cat
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredBackgrounds.map(bg => (
                  <div
                    key={bg.id}
                    onClick={() => setBackground(bg)}
                    className={`group cursor-pointer rounded-xl overflow-hidden transition-all duration-300 ${
                      background.id === bg.id
                        ? 'ring-4 ring-blue-500 scale-105 shadow-2xl'
                        : 'hover:ring-2 hover:ring-blue-400 hover:scale-102 shadow-lg'
                    }`}
                  >
                    <div className="relative aspect-video">
                      <img 
                        src={bg.image} 
                        alt={bg.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity"></div>
                      
                      {background.id === bg.id && (
                        <div className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                          Selected
                        </div>
                      )}
                    </div>
                    <div className="p-3 bg-gray-700">
                      <p className="font-semibold text-white text-sm mb-1">{bg.name}</p>
                      <p className="text-xs text-gray-400">{bg.category}</p>
                      {bg.description && (
                        <p className="text-xs text-gray-500 mt-1">{bg.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Info Box */}
              <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
                <h4 className="font-semibold text-blue-200 mb-2">🏠 Room Backgrounds</h4>
                <p className="text-sm text-blue-100">
                  These are real room images with visible windows. Select the room type that matches your customer's space.
                </p>
                <p className="text-xs text-blue-200 mt-2">
                  ✓ Bedroom: Cozy bedroom settings<br/>
                  ✓ Living Room: Family and sitting areas<br/>
                  ✓ Kitchen: Modern kitchen spaces<br/>
                  ✓ Dining: Dining room areas<br/>
                  ✓ Office: Work and study rooms<br/>
                  ✓ Hall: Entrance and hallway spaces
                </p>
                <p className="text-xs text-yellow-200 mt-2 font-semibold">
                  💡 Curtains will appear ONLY on the window area in the room
                </p>
              </div>
            </div>
          )}

          {/* Window Frames Tab */}
          {activeTab === 'frames' && (
            <div>
              <h3 className="text-xl font-bold text-white mb-4">Choose Window Frame Style</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {WINDOW_FRAMES.map(frame => (
                  <div
                    key={frame.id}
                    onClick={() => setWindowFrame(frame)}
                    className={`group cursor-pointer rounded-xl border-4 p-4 transition-all duration-300 ${
                      windowFrame.id === frame.id
                        ? 'border-blue-500 bg-blue-900 bg-opacity-30 scale-105 shadow-2xl'
                        : 'border-gray-600 bg-gray-700 hover:border-blue-400 hover:scale-102'
                    }`}
                  >
                    {/* Frame Preview */}
                    <div 
                      className="w-full h-24 rounded-lg mb-3 relative overflow-hidden shadow-inner"
                      style={{ 
                        borderWidth: `${frame.thickness}px`,
                        borderColor: frame.color,
                        backgroundColor: 'rgba(255,255,255,0.1)'
                      }}
                    >
                      {/* Window Panes */}
                      <div className="absolute inset-0 grid grid-cols-2 gap-1 p-1">
                        <div className="bg-white bg-opacity-20 rounded"></div>
                        <div className="bg-white bg-opacity-20 rounded"></div>
                        <div className="bg-white bg-opacity-20 rounded"></div>
                        <div className="bg-white bg-opacity-20 rounded"></div>
                      </div>

                      {/* Mullion */}
                      <div 
                        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
                        style={{ 
                          width: `${frame.thickness}px`,
                          backgroundColor: frame.color 
                        }}
                      ></div>
                      <div 
                        className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
                        style={{ 
                          height: `${frame.thickness}px`,
                          backgroundColor: frame.color 
                        }}
                      ></div>

                      {windowFrame.id === frame.id && (
                        <div className="absolute top-1 right-1 bg-blue-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
                          ✓
                        </div>
                      )}
                    </div>

                    {/* Frame Info */}
                    <div>
                      <p className="font-semibold text-white text-sm text-center mb-1">
                        {frame.name}
                      </p>
                      <p className="text-xs text-gray-400 text-center capitalize">
                        {frame.style}
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <div 
                          className="w-6 h-6 rounded border-2 border-gray-600"
                          style={{ backgroundColor: frame.color }}
                        ></div>
                        <span className="text-xs text-gray-400">{frame.thickness}px</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Frame Style Info */}
              <div className="mt-6 bg-gray-900 bg-opacity-50 rounded-lg p-4 border border-gray-700">
                <h4 className="font-semibold text-white mb-2">Selected Frame: {windowFrame.name}</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Style</p>
                    <p className="text-white font-semibold capitalize">{windowFrame.style}</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Border Thickness</p>
                    <p className="text-white font-semibold">{windowFrame.thickness}px</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Lighting Tab */}
          {activeTab === 'lighting' && (
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Lighting Preferences</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Day Mode */}
                <div
                  onClick={() => setLighting('day')}
                  className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
                    lighting === 'day'
                      ? 'bg-gradient-to-br from-yellow-500 to-orange-500 ring-4 ring-yellow-400 scale-105 shadow-2xl'
                      : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-4 rounded-full ${
                      lighting === 'day' ? 'bg-white bg-opacity-30' : 'bg-gray-600'
                    }`}>
                      <Sun size={32} className={lighting === 'day' ? 'text-white' : 'text-yellow-400'} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white">Day Mode</h4>
                      <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-400'}`}>
                        Bright & Natural
                      </p>
                    </div>
                  </div>
                  <p className={`text-sm ${lighting === 'day' ? 'text-white' : 'text-gray-300'}`}>
                    See your curtains in natural daylight conditions with bright, vibrant colors.
                  </p>
                  {lighting === 'day' && (
                    <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
                      <span className="text-white font-bold text-sm">✓ Currently Active</span>
                    </div>
                  )}
                </div>

                {/* Night Mode */}
                <div
                  onClick={() => setLighting('night')}
                  className={`cursor-pointer rounded-xl p-6 transition-all duration-300 ${
                    lighting === 'night'
                      ? 'bg-gradient-to-br from-blue-900 to-purple-900 ring-4 ring-blue-400 scale-105 shadow-2xl'
                      : 'bg-gray-700 hover:bg-gray-600 hover:scale-102'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-4 rounded-full ${
                      lighting === 'night' ? 'bg-white bg-opacity-20' : 'bg-gray-600'
                    }`}>
                      <Sun size={32} className={lighting === 'night' ? 'text-blue-200' : 'text-blue-400'} />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white">Night Mode</h4>
                      <p className={`text-sm ${lighting === 'night' ? 'text-blue-200' : 'text-gray-400'}`}>
                        Ambient & Cozy
                      </p>
                    </div>
                  </div>
                  <p className={`text-sm ${lighting === 'night' ? 'text-blue-100' : 'text-gray-300'}`}>
                    Preview how your curtains look in evening lighting with softer, dimmer ambiance.
                  </p>
                  {lighting === 'night' && (
                    <div className="mt-4 bg-white bg-opacity-20 rounded-lg p-2 text-center">
                      <span className="text-white font-bold text-sm">✓ Currently Active</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Lighting Tips */}
              <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
                <h4 className="font-semibold text-blue-200 mb-2">💡 Lighting Tips</h4>
                <ul className="text-sm text-blue-100 space-y-1">
                  <li>• Day mode shows true colors and fabric details</li>
                  <li>• Night mode helps visualize room ambiance</li>
                  <li>• Switch between modes to see full versatility</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 bg-gray-900">
          <button
            onClick={onClose}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-bold text-lg transition shadow-lg"
          >
            Apply Settings
          </button>
        </div>
      </div>
    </div>
  );
}