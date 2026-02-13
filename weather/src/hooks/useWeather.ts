// // import { useState, useEffect } from "react";
// // import { useQuery } from "@tanstack/react-query";
// // import { 
// //   getWeather, 
// //   getWeatherByCoords, 
// //   getForecast, 
// //   getForecastByCoords 
// // } from "../api/weather";

// // // 1. DEFINE THE ENUM (Safe Validation)
// // export enum Unit {
// //   Metric = "metric",     // Celsius
// //   Imperial = "imperial"  // Fahrenheit
// // }

// // export const useWeather = () => {
// //   const [city, setCity] = useState("");
// //   const [searchType, setSearchType] = useState<"city" | "coords" | null>(null);
// //   const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [localError, setLocalError] = useState<string | null>(null);
  
// //   // 2. ADD UNIT STATE (Default to Metric)
// //   const [unit, setUnit] = useState<Unit>(Unit.Metric);

// //   // --- FAVORITES FEATURE ---
// //   const [favorites, setFavorites] = useState<string[]>(() => {
// //     const saved = localStorage.getItem("weather-favorites");
// //     return saved ? JSON.parse(saved) : [];
// //   });

// //   useEffect(() => {
// //     localStorage.setItem("weather-favorites", JSON.stringify(favorites));
// //   }, [favorites]);

// //   const addFavorite = (cityToAdd: string) => {
// //     // Check if the city is NOT already in the list
// //     if (!favorites.includes(cityToAdd)) {
// //       // Limit to max 5 cities
// //       if (favorites.length < 5) {
// //         setFavorites([...favorites, cityToAdd]);
// //       } else {
// //         alert("You can only pin up to 5 cities. Remove one to add another.");
// //       }
// //     }
// //   };

// //   const removeFavorite = (cityToRemove: string) => {
// //     setFavorites(favorites.filter(c => c !== cityToRemove));
// //   };
// //   // -------------------------

// //   // 3. TOGGLE FUNCTION
// //   const toggleUnit = () => {
// //     setUnit((prev) => (prev === Unit.Metric ? Unit.Imperial : Unit.Metric));
// //   };

// //   const queryOptions = {
// //     enabled: !!(searchType && (searchQuery || coords)),
// //     staleTime: 1000 * 60 * 5,
// //     retry: false,
// //     refetchOnWindowFocus: false,
// //   };

// //   const weatherQuery = useQuery({
// //     // We added 'unit' to the key so it refreshes when unit changes
// //     queryKey: ["weather", searchType, searchQuery, coords, unit], 
// //     queryFn: () => {
// //       // PASS THE UNIT TO THE API FUNCTIONS HERE:
// //       if (searchType === "coords" && coords) 
// //         return getWeatherByCoords(coords.lat, coords.lon, unit);
      
// //       if (searchType === "city" && searchQuery) 
// //         return getWeather(searchQuery, unit);
      
// //       return null;
// //     },
// //     ...queryOptions,
// //   });

// //   const forecastQuery = useQuery({
// //     queryKey: ["forecast", searchType, searchQuery, coords, unit],
// //     queryFn: () => {
// //       // PASS THE UNIT HERE TOO:
// //       if (searchType === "coords" && coords) 
// //         return getForecastByCoords(coords.lat, coords.lon, unit);
      
// //       if (searchType === "city" && searchQuery) 
// //         return getForecast(searchQuery, unit);
      
// //       return null;
// //     },
// //     ...queryOptions,
// //   });

// //   // --- SEARCH LOGIC ---
// //   const handleSearch = (manualCity?: string) => {
// //     const term = (typeof manualCity === 'string') ? manualCity : city;

// //     if (term.trim()) {
// //       setLocalError(null);
// //       setSearchType("city");
// //       setSearchQuery(term); // Trigger search immediately
// //       setCoords(null);
      
// //       // Sync input box if we clicked a button
// //       if (typeof manualCity === 'string') {
// //         setCity(manualCity);
// //       }
// //     }
// //   };

// //   const handleLocationClick = () => {
// //     setLocalError(null);
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         (position) => {
// //           setSearchType("coords");
// //           setCoords({ lat: position.coords.latitude, lon: position.coords.longitude });
// //           setSearchQuery("");
// //         },
// //         (error) => {
// //           let errorMessage = "Unable to retrieve location.";
// //           if (error.code === error.PERMISSION_DENIED) {
// //             errorMessage = "Location permission denied. Please enable it in settings.";
// //           }
// //           setLocalError(errorMessage);
// //         }
// //       );
// //     } else {
// //       setLocalError("Geolocation is not supported by this browser.");
// //     }
// //   };

// //   return {
// //     city,
// //     setCity,
// //     weather: weatherQuery.data,
// //     forecast: forecastQuery.data,
// //     isLoading: weatherQuery.isFetching || forecastQuery.isFetching,
// //     error: localError || weatherQuery.error || forecastQuery.error,
// //     handleSearch,
// //     handleLocationClick,
// //     favorites,
// //     addFavorite,
// //     removeFavorite,
// //     unit,       
// //     toggleUnit, 
// //   };
// // };

// import { useState, useEffect } from "react";
// import { useQuery } from "@tanstack/react-query";
// import { 
//   getWeather, 
//   getWeatherByCoords, 
//   getForecast, 
//   getForecastByCoords,
//   Unit,
//   WeatherData // Ensure this is exported from your api/weather.ts
// } from "../api/weather";

// // 1. DEFINE THE SUMMARY TYPE
// export interface WeatherSummary {
//   cityName: string;
//   temp: string;
//   feelsLike: string;
//   condition: string;
//   description: string;
//   humidity: string;
//   wind: string;
//   icon: string;
//   coord: { lat: number; lon: number }; // Kept for MapBox
// }

// // 2. THE FORMATTER FUNCTION
// const formatWeatherSummary = (data: WeatherData, unit: Unit): WeatherSummary => {
//   const isMetric = unit === Unit.Celsius;
  
//   return {
//     cityName: data.name,
//     temp: `${Math.round(data.main.temp)}°${isMetric ? "C" : "F"}`,
//     feelsLike: `${Math.round(data.main.feels_like)}°${isMetric ? "C" : "F"}`,
//     condition: data.weather[0]?.main,
//     description: data.weather[0]?.description.charAt(0).toUpperCase() + data.weather[0]?.description.slice(1),
//     humidity: `${data.main.humidity}%`,
//     wind: `${data.wind.speed} ${isMetric ? "m/s" : "mph"}`,
//     icon: `https://openweathermap.org/img/wn/${data.weather[0]?.icon}@4x.png`,
//     coord: data.coord
//   };
// };

// export const useWeather = () => {
//   const [city, setCity] = useState("");
//   const [searchType, setSearchType] = useState<"city" | "coords" | null>(null);
//   const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [localError, setLocalError] = useState<string | null>(null);
//   const [unit, setUnit] = useState<Unit>(Unit.Celsius);

//   const [favorites, setFavorites] = useState<string[]>(() => {
//     const saved = localStorage.getItem("weather-favorites");
//     return saved ? JSON.parse(saved) : [];
//   });

//   useEffect(() => {
//     localStorage.setItem("weather-favorites", JSON.stringify(favorites));
//   }, [favorites]);

//   const addFavorite = (cityToAdd: string) => {
//     if (!favorites.includes(cityToAdd) && favorites.length < 5) {
//       setFavorites([...favorites, cityToAdd]);
//     } else if (favorites.length >= 5) {
//       alert("You can only pin up to 5 cities.");
//     }
//   };

//   const removeFavorite = (cityToRemove: string) => {
//     setFavorites(favorites.filter(c => c !== cityToRemove));
//   };

//   const toggleUnit = () => {
//     setUnit((prev) => (prev === Unit.Celsius ? Unit.Fahrenheit : Unit.Celsius));
//   };

//   const queryOptions = {
//     enabled: !!(searchType && (searchQuery || coords)),
//     staleTime: 1000 * 60 * 5,
//     retry: false,
//     refetchOnWindowFocus: false,
//   };

//   const weatherQuery = useQuery({
//     queryKey: ["weather", searchType, searchQuery, coords, unit], 
//     queryFn: () => {
//       if (searchType === "coords" && coords) return getWeatherByCoords(coords.lat, coords.lon, unit);
//       if (searchType === "city" && searchQuery) return getWeather(searchQuery, unit);
//       return null;
//     },
//     // INTEGRATION: Transform the data here!
//     select: (data) => data ? formatWeatherSummary(data, unit) : null,
//     ...queryOptions,
//   });

//   const forecastQuery = useQuery({
//     queryKey: ["forecast", searchType, searchQuery, coords, unit],
//     queryFn: () => {
//       if (searchType === "coords" && coords) return getForecastByCoords(coords.lat, coords.lon, unit);
//       if (searchType === "city" && searchQuery) return getForecast(searchQuery, unit);
//       return null;
//     },
//     ...queryOptions,
//   });

//   const handleSearch = (manualCity?: string) => {
//     const term = (typeof manualCity === 'string') ? manualCity : city;
//     if (term.trim()) {
//       setLocalError(null);
//       setSearchType("city");
//       setSearchQuery(term);
//       setCoords(null);
//       if (typeof manualCity === 'string') setCity(manualCity);
//     }
//   };

//   const handleLocationClick = () => {
//     setLocalError(null);
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setSearchType("coords");
//           setCoords({ lat: position.coords.latitude, lon: position.coords.longitude });
//           setSearchQuery("");
//         },
//         (error) => {
//           setLocalError(error.code === error.PERMISSION_DENIED ? "Location permission denied." : "Unable to retrieve location.");
//         }
//       );
//     } else {
//       setLocalError("Geolocation is not supported.");
//     }
//   };

//   return {
//     city,
//     setCity,
//     // weather now returns the formatted WeatherSummary object
//     weather: weatherQuery.data as WeatherSummary | null, 
//     forecast: forecastQuery.data,
//     isLoading: weatherQuery.isFetching || forecastQuery.isFetching,
//     error: localError || weatherQuery.error || forecastQuery.error,
//     handleSearch,
//     handleLocationClick,
//     favorites,
//     addFavorite,
//     removeFavorite,
//     unit,       
//     toggleUnit, 
//   };
// };
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  getWeather, 
  getWeatherByCoords, 
  getForecast, 
  getForecastByCoords,
  Unit,
  WeatherData 
} from "../api/weather";

// 1. THE TYPED SUMMARY INTERFACE
export interface WeatherSummary {
  cityName: string;
  temp: string;
  feelsLike: string;
  condition: string;
  description: string;
  humidity: string;
  wind: string;
  icon: string;
  coord: { lat: number; lon: number };
}

// 2. THE FORMATTER FUNCTION (Handles "undefined" safely)
const formatWeatherSummary = (data: WeatherData, unit: Unit): WeatherSummary => {
  const isMetric = unit === Unit.Celsius;
  
  // Provide safe fallbacks for the weather array
  const weatherMain = data.weather?.[0] ?? { main: "N/A", description: "No data", icon: "01d" };

  return {
    cityName: data.name,
    temp: `${Math.round(data.main.temp)}°${isMetric ? "C" : "F"}`,
    feelsLike: `${Math.round(data.main.feels_like)}°${isMetric ? "C" : "F"}`,
    condition: weatherMain.main,
    description: weatherMain.description.charAt(0).toUpperCase() + weatherMain.description.slice(1),
    humidity: `${data.main.humidity}%`,
    wind: `${data.wind.speed} ${isMetric ? "m/s" : "mph"}`,
    icon: `https://openweathermap.org/img/wn/${weatherMain.icon}@4x.png`,
    coord: data.coord
  };
};

export const useWeather = () => {
  const [city, setCity] = useState("");
  const [searchType, setSearchType] = useState<"city" | "coords" | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const [unit, setUnit] = useState<Unit>(Unit.Celsius);

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("weather-favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("weather-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (cityToAdd: string) => {
    if (!favorites.includes(cityToAdd) && favorites.length < 5) {
      setFavorites([...favorites, cityToAdd]);
    }
  };

  const removeFavorite = (cityToRemove: string) => {
    setFavorites(favorites.filter(c => c !== cityToRemove));
  };

  const toggleUnit = () => {
    setUnit((prev) => (prev === Unit.Celsius ? Unit.Fahrenheit : Unit.Celsius));
  };

  const queryOptions = {
    enabled: !!(searchType && (searchQuery || coords)),
    staleTime: 1000 * 60 * 5,
    retry: false,
    refetchOnWindowFocus: false,
  };

  const weatherQuery = useQuery({
    queryKey: ["weather", searchType, searchQuery, coords, unit], 
    queryFn: () => {
      if (searchType === "coords" && coords) return getWeatherByCoords(coords.lat, coords.lon, unit);
      if (searchType === "city" && searchQuery) return getWeather(searchQuery, unit);
      return null;
    },
    select: (data) => data ? formatWeatherSummary(data, unit) : null,
    ...queryOptions,
  });

  const forecastQuery = useQuery({
    queryKey: ["forecast", searchType, searchQuery, coords, unit],
    queryFn: () => {
      if (searchType === "coords" && coords) return getForecastByCoords(coords.lat, coords.lon, unit);
      if (searchType === "city" && searchQuery) return getForecast(searchQuery, unit);
      return null;
    },
    ...queryOptions,
  });

  const handleSearch = (manualCity?: string) => {
    const term = (typeof manualCity === 'string') ? manualCity : city;
    if (term.trim()) {
      setLocalError(null);
      setSearchType("city");
      setSearchQuery(term);
      setCoords(null);
      if (typeof manualCity === 'string') setCity(manualCity);
    }
  };

  const handleLocationClick = () => {
    setLocalError(null);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSearchType("coords");
          setCoords({ lat: position.coords.latitude, lon: position.coords.longitude });
          setSearchQuery("");
        },
        //(error) => setLocalError("Location permission denied.")
      );
    }
  };

  return {
    city,
    setCity,
    weather: weatherQuery.data as WeatherSummary | null, 
    forecast: forecastQuery.data,
    isLoading: weatherQuery.isFetching || forecastQuery.isFetching,
    error: localError || weatherQuery.error || forecastQuery.error,
    handleSearch,
    handleLocationClick,
    favorites,
    addFavorite,
    removeFavorite,
    unit,       
    toggleUnit, 
  };
};