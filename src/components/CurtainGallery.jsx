import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

export default function CurtainGallery({ curtains, selectedCurtain, onSelectCurtain }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredCurtains = curtains.filter(curtain => {
    const matchesSearch = curtain.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         curtain.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || curtain.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const types = ['all', ...new Set(curtains.map(c => c.type))];

  return (
    <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-4">Select Your Curtain</h2>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search curtains..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="pl-10 pr-8 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Curtain Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredCurtains.map(curtain => (
          <div
            key={curtain.id}
            onClick={() => onSelectCurtain(curtain)}
            className={`group bg-gray-700 rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
              selectedCurtain?.id === curtain.id 
                ? 'ring-4 ring-blue-500 scale-105' 
                : 'hover:ring-2 hover:ring-blue-400'
            }`}
          >
            {/* Image Preview */}
            <div 
              className="h-40 relative overflow-hidden"
              style={{
                backgroundColor: curtain.color,
                backgroundImage: `linear-gradient(135deg, ${curtain.color} 0%, ${curtain.secondaryColor} 100%)`
              }}
            >
              {/* Fabric Texture Overlay */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `url(${curtain.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  mixBlendMode: 'multiply'
                }}
              ></div>

              {/* Price Badge */}
              <div className="absolute top-2 right-2 bg-white bg-opacity-95 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-800 shadow-lg">
                ${curtain.price}/m²
              </div>

              {/* Selected Badge */}
              {selectedCurtain?.id === curtain.id && (
                <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                  Selected
                </div>
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
            </div>

            {/* Info Section */}
            <div className="p-3 bg-gray-700">
              <h3 className="font-bold text-white text-sm mb-1 line-clamp-1">{curtain.name}</h3>
              <p className="text-xs text-gray-300 mb-2">{curtain.type}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs bg-gray-600 text-gray-200 px-2 py-1 rounded capitalize">
                  {curtain.pattern}
                </span>
                <div className="flex items-center gap-1">
                  <div 
                    className="w-5 h-5 rounded-full border-2 border-gray-500 shadow-inner"
                    style={{ backgroundColor: curtain.color }}
                  ></div>
                  <div 
                    className="w-5 h-5 rounded-full border-2 border-gray-500 shadow-inner"
                    style={{ backgroundColor: curtain.secondaryColor }}
                  ></div>
                </div>
              </div>

              {/* Material Badge */}
              <div className="mt-2 text-xs text-gray-400 flex items-center justify-between">
                <span className="capitalize">{curtain.texture} weight</span>
                <span className="opacity-75">{Math.round(curtain.opacity * 100)}% opacity</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCurtains.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No curtains found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
