import React from 'react';
import { Heart, Trash2, Calendar, DollarSign } from 'lucide-react';

export default function SavedFavorites({ favorites, onLoadFavorite }) {
  if (favorites.length === 0) {
    return null;
  }

  const deleteFavorite = (id, e) => {
    e.stopPropagation();
    const confirmed = window.confirm('Are you sure you want to delete this favorite?');
    if (confirmed) {
      const updated = favorites.filter(fav => fav.id !== id);
      localStorage.setItem('curtainFavorites', JSON.stringify(updated));
      window.location.reload();
    }
  };

  return (
    <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-gray-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-pink-600 rounded-lg">
          <Heart className="text-white" size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Saved Favorites</h3>
          <p className="text-gray-400 text-sm">{favorites.length} saved configuration{favorites.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.slice(-9).reverse().map(fav => {
          const widthInMeters = fav.dimensions?.unit === 'cm' ? fav.dimensions?.width / 100 : fav.dimensions?.width * 2.54 / 100;
          const heightInMeters = fav.dimensions?.unit === 'cm' ? fav.dimensions?.height / 100 : fav.dimensions?.height * 2.54 / 100;
          const area = widthInMeters * heightInMeters;
          const price = (fav.curtain.price * area).toFixed(2);

          return (
            <div
              key={fav.id}
              onClick={() => onLoadFavorite(fav)}
              className="group bg-gray-700 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:scale-102 hover:shadow-2xl border border-gray-600 hover:border-blue-500"
            >
              {/* Preview */}
              <div 
                className="h-32 relative"
                style={{
                  backgroundColor: fav.curtain.color,
                  backgroundImage: `linear-gradient(135deg, ${fav.curtain.color} 0%, ${fav.curtain.secondaryColor} 100%)`
                }}
              >
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `url(${fav.curtain.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                ></div>

                {/* Delete Button */}
                <button
                  onClick={(e) => deleteFavorite(fav.id, e)}
                  className="absolute top-2 right-2 p-2 bg-red-600 bg-opacity-0 group-hover:bg-opacity-100 text-white rounded-lg transition opacity-0 group-hover:opacity-100 hover:bg-red-700"
                >
                  <Trash2 size={16} />
                </button>

                {/* Load Indicator */}
                <div className="absolute inset-0 bg-blue-600 bg-opacity-0 group-hover:bg-opacity-20 transition flex items-center justify-center">
                  <span className="text-white font-bold opacity-0 group-hover:opacity-100 transition bg-blue-600 px-4 py-2 rounded-lg">
                    Load Configuration
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h4 className="font-bold text-white mb-2">{fav.curtain.name}</h4>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-gray-300">
                    <span>Dimensions:</span>
                    <span className="font-semibold">
                      {fav.dimensions?.width} x {fav.dimensions?.height} {fav.dimensions?.unit}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-gray-300">
                    <span>Background:</span>
                    <span className="font-semibold truncate ml-2 max-w-[120px]">
                      {fav.background.name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-gray-300">
                    <span>Frame:</span>
                    <span className="font-semibold truncate ml-2 max-w-[120px]">
                      {fav.windowFrame.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gray-600">
                    <DollarSign size={16} className="text-green-400" />
                    <span className="text-green-400 font-bold">${price}</span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <Calendar size={14} />
                    <span>{new Date(fav.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {favorites.length > 9 && (
        <div className="mt-4 text-center text-gray-400 text-sm">
          Showing 9 most recent favorites out of {favorites.length}
        </div>
      )}
    </div>
  );
}
