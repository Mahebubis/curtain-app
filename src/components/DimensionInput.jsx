import React from 'react';
import { Ruler, DollarSign, ArrowRight } from 'lucide-react';

export default function DimensionInput({ 
  dimensions, 
  setDimensions, 
  selectedCurtain,
  calculatePrice,
  onVisualize 
}) {
  const convertUnit = (value, from, to) => {
    if (from === to) return value;
    if (from === 'cm' && to === 'inch') return (value / 2.54).toFixed(1);
    if (from === 'inch' && to === 'cm') return (value * 2.54).toFixed(1);
    return value;
  };

  const handleUnitChange = (newUnit) => {
    const newWidth = parseFloat(convertUnit(dimensions?.width, dimensions?.unit, newUnit));
    const newHeight = parseFloat(convertUnit(dimensions?.height, dimensions?.unit, newUnit));
    setDimensions({ width: newWidth, height: newHeight, unit: newUnit });
  };

  const calculateArea = () => {
    const widthInMeters = dimensions?.unit === 'cm' ? dimensions?.width / 100 : dimensions?.width * 2.54 / 100;
    const heightInMeters = dimensions?.unit === 'cm' ? dimensions?.height / 100 : dimensions?.height * 2.54 / 100;
    return (widthInMeters * heightInMeters).toFixed(2);
  };

  const presetSizes = [
    { name: 'Small', width: 120, height: 150, unit: 'cm' },
    { name: 'Medium', width: 180, height: 220, unit: 'cm' },
    { name: 'Large', width: 240, height: 280, unit: 'cm' },
    { name: 'XL', width: 300, height: 300, unit: 'cm' }
  ];

  return (
    <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-600 rounded-lg">
          <Ruler className="text-white" size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Window Dimensions</h3>
          <p className="text-gray-400 text-sm">Enter your window measurements</p>
        </div>
      </div>

      {/* Quick Presets */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-3">Quick Size Presets</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {presetSizes.map(preset => (
            <button
              key={preset.name}
              onClick={() => setDimensions({
                width: preset?.width,
                height: preset?.height,
                unit: preset?.unit
              })}
              className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition border border-gray-600 text-sm font-medium"
            >
              {preset.name}
              <div className="text-xs text-gray-400 mt-1">
                {preset?.width}x{preset?.height}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Dimensions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* Width Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Width
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={dimensions?.width}
              onChange={(e) => setDimensions({
                ...dimensions,
                width: parseFloat(e.target.value) || 0
              })}
              className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
              step="1"
            />
            <select
              value={dimensions?.unit}
              onChange={(e) => handleUnitChange(e.target.value)}
              className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="cm">cm</option>
              <option value="inch">inch</option>
            </select>
          </div>
        </div>

        {/* Height Input */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Height
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={dimensions?.height}
              onChange={(e) => setDimensions({
                ...dimensions,
                height: parseFloat(e.target.value) || 0
              })}
              className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="0"
              step="1"
            />
            <div className="px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-400 pointer-events-none">
              {dimensions?.unit}
            </div>
          </div>
        </div>

        {/* Price Display */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Estimated Price
          </label>
          <div className="px-4 py-3 bg-gradient-to-r from-green-600 to-green-700 border border-green-500 rounded-lg shadow-lg">
            <div className="flex items-center gap-2">
              <DollarSign className="text-white" size={20} />
              <span className="text-white font-bold text-2xl">{calculatePrice()}</span>
            </div>
            <p className="text-green-100 text-xs mt-1">
              {calculateArea()} m² • ${selectedCurtain.price}/m²
            </p>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-gray-900 bg-opacity-50 rounded-lg p-4 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-400 mb-1">Material</p>
            <p className="text-white font-semibold">{selectedCurtain.type}</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Pattern</p>
            <p className="text-white font-semibold capitalize">{selectedCurtain.pattern}</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Opacity</p>
            <p className="text-white font-semibold">{Math.round(selectedCurtain.opacity * 100)}%</p>
          </div>
          <div>
            <p className="text-gray-400 mb-1">Area</p>
            <p className="text-white font-semibold">{calculateArea()} m²</p>
          </div>
        </div>
      </div>

      {/* Visualize Button */}
      <button
        onClick={onVisualize}
        disabled={dimensions?.width <= 0 || dimensions?.height <= 0}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-lg font-bold text-lg transition shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        Visualize Curtain
        <ArrowRight size={24} />
      </button>

      {/* Tips */}
      <div className="mt-6 bg-blue-900 bg-opacity-30 border border-blue-700 rounded-lg p-4">
        <p className="text-blue-200 text-sm">
          <strong>Tip:</strong> Measure your window from the top of the rod to where you want the curtain to end. 
          Add 10-20cm extra for proper draping.
        </p>
      </div>
    </div>
  );
}
