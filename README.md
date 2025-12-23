# ELEC3 Final Project 🚀

A collection of four interactive web development projects showcasing JavaScript, HTML5, CSS3, and API integration skills.

---

## 📋 Project Portfolio Overview

This repository contains four complete web applications, each demonstrating different web development concepts and technologies:

| Project | Description | Key Features |
|---------|-------------|--------------|
| **REST Countries Explorer** | Global country data explorer | Search, filter, compare, dark mode |
| **Weather API** | Real-time weather information | Location-based weather, forecasts |
| **Calculator** | Advanced calculation tool | Operations, history, responsive design |
| **Stopwatch** | Precision timing application | Start, stop, lap tracking, clean UI |

---

## 🌍 Project 1: REST Countries Explorer

### Description
An interactive web application that allows users to search, filter, and compare countries from around the world. Provides comprehensive country information including flags, capitals, regions, populations, independence status, and landlocked properties.

### Features
- ✅ Full-text search (country names & capitals)
- ✅ Region filtering (Africa, Americas, Asia, Europe, Oceania, Antarctic)
- ✅ Advanced filters (independent, landlocked countries)
- ✅ Side-by-side country comparison
- ✅ Live statistics dashboard
- ✅ **Dark/Light theme toggle with persistence**
- ✅ Responsive design
- ✅ Custom dropdown menu

### API Used
**REST Countries API v3.1**
- Base URL: `https://restcountries.com/v3.1`
- Endpoints: `/all`, `/name/{name}`, `/alpha/{code}`
- Authentication: None (Public API)
- Data: Country names, capitals, regions, populations, flags, currencies, languages

### How to Run
```bash
cd final-project-elec3/rest-countries-api
# Open index.html in browser or use local server
python -m http.server 8000  # Then visit http://localhost:8000
```

---

## 🌤️ Project 2: Weather API

### Description
Real-time weather application providing current weather conditions, forecasts, and location-based data. Users can search for any location worldwide and get detailed meteorological information.

### Features
- ✅ Location-based weather search
- ✅ Real-time temperature & conditions
- ✅ Humidity, wind speed, visibility data
- ✅ 5-day forecast view
- ✅ Dynamic weather icons
- ✅ Responsive layout
- ✅ Error handling

### API Used
**OpenWeatherMap API** (or similar weather API)
- Base URL: `https://api.openweathermap.org/`
- Endpoints: `/data/2.5/weather`, `/data/2.5/forecast`
- Authentication: API Key required
- Data: Temperature, conditions, humidity, wind, precipitation

### How to Run
```bash
cd final-project-elec3/weather-api
# Add your API key to script.js
# Open index.html in browser
```

---

## 🧮 Project 3: Calculator

### Description
A full-featured calculator application with advanced functions, operation history, and a clean, intuitive interface. Supports basic arithmetic operations with a responsive design.

### Features
- ✅ Basic arithmetic operations (+, -, ×, ÷)
- ✅ Advanced functions (square root, percentage, etc.)
- ✅ Operation history/memory
- ✅ Clear and backspace functions
- ✅ Responsive number pad layout
- ✅ Real-time display updates
- ✅ Error handling

### Technologies
- Vanilla JavaScript
- HTML5
- CSS3 with flexbox/grid

### How to Run
```bash
cd final-project-elec3/calculator
# Open index.html in browser - No dependencies or API keys needed
```

---

## ⏱️ Project 4: Stopwatch

### Description
A precision stopwatch application for accurate time tracking. Features lap tracking, start/stop controls, and a clean display for easy readability during timing activities.

### Features
- ✅ Start/stop functionality
- ✅ Lap recording and display
- ✅ Reset timer
- ✅ Millisecond precision
- ✅ Clean, minimalist UI
- ✅ Responsive design
- ✅ Real-time display updates

### Technologies
- Vanilla JavaScript
- HTML5
- CSS3

### How to Run
```bash
cd final-project-elec3/stopwatch
# Open index.html in browser - No dependencies or API keys needed
```

---

## 🎯 Project Structure

```
final-project-elec3/
├── README.md                    # This file
├── calculator/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── rest-countries-api/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── README.md
├── stopwatch/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── weather-api/
    ├── index.html
    ├── script.js
    └── style.css
```

---

## 🚀 General Instructions to Run

### Prerequisites
- **Web Browser**: Chrome, Firefox, Safari, or Edge (any modern browser)
- **Internet Connection**: Required for API-based projects (REST Countries, Weather API)
- **Text Editor** (optional): VS Code or similar for code viewing/editing

### Quick Start - Local Server Method (Recommended)

**Using Python 3:**
```bash
cd final-project-elec3
python -m http.server 8000
# Open http://localhost:8000
```

**Using Python 2:**
```bash
cd final-project-elec3
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
cd final-project-elec3
npx http-server
```

**Using VS Code Live Server:**
1. Install "Live Server" extension in VS Code
2. Right-click any `index.html` file
3. Select "Open with Live Server"

### Direct Browser Opening
- Navigate to the project folder
- Double-click `index.html` to open in default browser
- Works offline for Calculator and Stopwatch projects

### API Setup (For REST Countries & Weather API Projects)

**REST Countries API:**
- ✅ No API key required (public API)
- ✅ Completely free to use
- ✅ Rate limits: 60 requests per minute

**Weather API:**
- 📝 Requires free API key from OpenWeatherMap
- 🔗 Sign up: https://openweathermap.org/api
- 🔑 Add key to `weather-api/script.js`

---

## 💻 Technologies Used Across Projects

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **APIs**: REST Countries API, OpenWeatherMap API
- **Design Patterns**: 
  - Fetch API for HTTP requests
  - Async/Await for asynchronous operations
  - Event delegation and listeners
  - DOM manipulation and rendering
  - State management
  - Responsive design with media queries
  - CSS variables for theming

---

## 👩‍💻 Developer Information (Solo Project)

**Developer Name:** Tiffany Angel B. Caoile

**Role:** Solo Developer

### Responsibilities Across All Projects:

✅ **API Integration**
- Integrated REST Countries API v3.1
- Integrated weather data APIs
- Error handling and data validation
- Rate limiting considerations
- Asynchronous data fetching with error recovery

✅ **JavaScript Logic & Data Processing**
- Complex filtering and search algorithms
- Real-time calculations and state management
- Event handling and user interactions
- Data caching for performance
- Custom UI component development (dropdown menus)
- Theme persistence using localStorage

✅ **UI & CSS Design**
- Responsive layouts (mobile-first approach)
- Modern glassmorphic design patterns
- Dark/Light theme implementation
- Smooth animations and transitions
- Accessible color contrasts
- Professional typography and spacing
- Interactive hover effects and feedback

✅ **GitHub & Documentation**
- Version control and repository management
- Comprehensive README documentation
- Clean, maintainable code structure
- Detailed comments and function documentation
- Code organization and folder structure

---

## 🎨 Design Highlights

- **Responsive Design**: All projects work seamlessly on mobile, tablet, and desktop
- **Dark Mode**: REST Countries Explorer features theme switching with persistence
- **Accessible UI**: Proper ARIA labels, semantic HTML, keyboard navigation
- **Performance**: Optimized API queries, data caching, efficient DOM updates
- **Visual Polish**: Smooth animations, gradient backgrounds, custom components

---

## 🔧 Features Summary

### REST Countries Explorer
- 🔍 Advanced search and filtering
- 🌍 250+ countries data
- 🔄 Side-by-side comparison
- 🎨 Dark/Light theme toggle
- 📱 Fully responsive

### Weather API
- 🌡️ Real-time weather
- 📍 Location search
- 📅 5-day forecast
- 🌪️ Detailed metrics
- 📱 Responsive design

### Calculator
- ➕ Basic operations
- 📊 History tracking
- 🔢 Advanced functions
- 📱 Mobile-friendly
- ⚡ Instant calculations

### Stopwatch
- ⏱️ Precision timing
- 📋 Lap tracking
- 🔄 Reset function
- 📱 Clean interface
- ⚡ Real-time updates

---

## 🚀 Future Enhancements

- **REST Countries**: Map integration, historical data, export to PDF
- **Weather**: Advanced forecasts, weather alerts, multi-location tracking
- **Calculator**: Scientific mode, custom themes, calculation history export
- **Stopwatch**: Custom intervals, notifications, split-time analysis

---

## 📝 License

These projects are open for educational use and personal portfolio showcasing.

---

## 🙋 Support

For questions or issues with any project:
1. Check the individual project README files
2. Review the code comments in JavaScript files
3. Refer to API documentation links
4. Contact the developer for clarification

---

## GDrive link for Demo Video



---

**Happy Coding! 💻✨**

*Last Updated: December 17, 2025*
