# ☁️ WeatherDash

A high-performance, real-time weather dashboard built with **React**, **TypeScript**, and **Tailwind CSS**. WeatherDash provides a glassmorphic interface to track current conditions, 24-hour temperature trends, and local maps.

---

## 🚀 Technical Workflow

The application follows a structured data-flow to ensure a seamless and reactive user experience:



1.  **The Trigger**: The user enters a city in the `SearchBox` or clicks the location button. This updates the state and triggers the logic.
2.  **The Brain (`useWeather` Hook)**: A custom hook acts as the central coordinator. It uses **TanStack Query** to monitor state changes and manage API requests.
3.  **Data Fetching (API Layer)**: The app calls the OpenWeatherMap API via **Axios**. It securely handles the API key and manages errors (like invalid cities or network issues).
4.  **Component Synchronization**: Once data is fetched, it is distributed across the UI:
    * **WeatherCard**: Displays current metrics (Temp, Humidity, Wind).
    * **HourlyGraph**: Renders a 24-hour trend using **Recharts**.
    * **MapBox**: Centers an interactive map on the target coordinates.
5.  **Polishing**: `date-fns` formats timestamps into readable hours, and Tailwind CSS applies the final visual styling.

---

## 🛠️ Tech Stack

* **Framework**: [React](https://reactjs.org/) (Vite)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **State Management**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
* **Charts**: [Recharts](https://recharts.org/)
* **Maps**: [Leaflet](https://leafletjs.com/) / [React-Leaflet](https://react-leaflet.js.org/)
* **HTTP Client**: [Axios](https://axios-http.com/)

---

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/weather-dash.git](https://github.com/your-username/weather-dash.git)
cd weather-dash
