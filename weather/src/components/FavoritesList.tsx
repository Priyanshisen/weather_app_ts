interface FavoritesListProps {
    favorites: string[];
    onSelect: (city: string) => void;
    onRemove: (city: string) => void;
  }
  
  export const FavoritesList = ({ favorites, onSelect, onRemove }: FavoritesListProps) => {
    if (favorites.length === 0) return null;
  
    return (
      <div className="w-full max-w-4xl mt-8">
        <h3 className="text-white text-lg font-bold mb-3">Saved Locations</h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {favorites.map((city) => (
            <div key={city} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 hover:bg-white/20 transition">
              {/* Click name to search */}
              <span 
                onClick={() => onSelect(city)}
                className="text-white cursor-pointer font-medium"
              >
                {city}
              </span>
              {/* Click X to remove */}
              <button 
                onClick={() => onRemove(city)}
                className="text-red-300 hover:text-red-100 ml-2 font-bold"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };