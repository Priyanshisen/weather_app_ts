import { useWeather } from "./hooks/useWeather"; 
import { SearchBox } from "./components/SearchBox";
import { WeatherCard } from "./components/WeatherCard";
import { DailyForecast } from "./components/DailyForecast";
import { HourlyGraph } from "./components/HourlyGraph";
import { MapBox } from "./components/MapBox";
import { FavoritesList } from "./components/FavoritesList";

function App() {
  const { 
    city, 
    setCity, 
    weather, 
    forecast, 
    isLoading, 
    error, 
    handleSearch, 
    handleLocationClick, 
    favorites, 
    addFavorite, 
    removeFavorite, 
    unit, 
    toggleUnit  
  } = useWeather();

  // Helper to load a favorite city
  const loadFavorite = (savedCity: string) => {
    setCity(savedCity); 
    handleSearch(savedCity); 
  };

  // Helper to extract error message safely
  const getErrorMessage = () => {
    if (typeof error === 'string') return error;
    if (error instanceof Error) return error.message;
    return "An unknown error occurred";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 p-4 md:p-8 text-white">
      
      {/* HEADER AREA */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between mb-8 gap-4 relative z-10">
        <h1 className="text-4xl font-bold tracking-tight">
          ☁️ Weather<span className="text-blue-400">Dash</span>
        </h1>
        
        <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
          <SearchBox 
            city={city} 
            setCity={setCity} 
            handleSearch={handleSearch} 
            handleLocationClick={handleLocationClick} 
          />
          
          <button
            onClick={toggleUnit}
            className="px-4 py-2 rounded-lg font-bold bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white w-full md:w-auto shadow-lg backdrop-blur-sm"
          >
            {unit === "metric" ? "°C" : "°F"}
          </button>
        </div>
      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="max-w-md mx-auto mb-8 bg-red-500/20 border border-red-500 text-red-100 px-4 py-2 rounded-lg text-center">
          {getErrorMessage()}
        </div>
      )}

      {/* LOADING STATE */}
      {isLoading && !weather && (
        <div className="text-center animate-pulse text-xl py-20 text-blue-200">
          Gathering weather intelligence....
        </div>
      )}

      {/* MAIN CONTENT GRID */}
      {weather && forecast && (
        <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 transition-opacity duration-500 ${isLoading ? 'opacity-50' : 'opacity-100'}`}>
          
          {/* LEFT COLUMN: THE MAP */}
          <div className="h-[400px] lg:h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
             <MapBox lat={weather.coord.lat} lon={weather.coord.lon} />
          </div>

          {/* RIGHT COLUMN: DATA DASHBOARD */}
          <div className="flex flex-col gap-6">
            
            {/* PIN BUTTON ACTION BAR - Uses cityName */}
            <div className="flex justify-end">
              <button
                onClick={() => addFavorite(weather.cityName)}
                disabled={favorites.includes(weather.cityName)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-medium transition-all shadow-lg ${
                  favorites.includes(weather.cityName)
                    ? "bg-green-500/20 text-green-300 border border-green-500/50 cursor-default"
                    : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
                }`}
              >
                {favorites.includes(weather.cityName) ? "★ Pinned" : "☆ Pin City"}
              </button>
            </div>

            <WeatherCard data={weather} />
            <HourlyGraph data={forecast} />
            <DailyForecast data={forecast} />
          </div>
        </div>
      )}

      {/* FAVORITES SECTION */}
      {(weather || favorites.length > 0) && (
        <div className="max-w-7xl mx-auto mt-12">
          <FavoritesList 
            favorites={favorites} 
            onSelect={loadFavorite} 
            onRemove={removeFavorite} 
          />
        </div>
      )}

      {/* EMPTY STATE */}
      {!weather && !isLoading && !error && (
        <div className="text-center py-32 text-blue-200/50">
          <p className="text-2xl font-light italic">Enter a city to see the magic happen.</p>
        </div>
      )}
      
    </div>
  );
}

export default App;