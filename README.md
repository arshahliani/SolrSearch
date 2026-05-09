# ⚡ SolrSearch - Electronics Catalog

A modern, responsive React-based electronics product search application with advanced filtering, real-time search capabilities, and faceted navigation. Built to simulate Apache Solr search functionality with an intuitive user interface.

## 🎯 Features

### Core Search Capabilities
- **🔍 Real-time Search** - Instant product search with live results
- **💡 Autocomplete Suggestions** - Smart autocomplete with up to 6 matching products as you type
- **🎨 Search Term Highlighting** - Highlighted search keywords in results for better visibility
- **📊 Full-Text Search** - Search across product names, descriptions, brands, categories, and tags

### Filtering & Navigation
- **📁 Category Filters** - Filter products by category (Smartphones, Laptops, Headphones, Televisions, Cameras, Wearables)
- **🏷️ Brand Filters** - Filter by brand with dropdown selection
- **💰 Price Range Filters** - Set minimum and maximum price boundaries
- **⭐ Rating Filters** - Filter by minimum rating (4.8★, 4.5★, 4.3★, 4.0★)
- **🎯 Faceted Navigation** - Visual representation of available facets with counts

### Sorting & Pagination
- **↕️ Multiple Sort Options** - Sort by Relevance, Price (Low→High, High→Low), Top Rated, and Name (A→Z)
- **📄 Smart Pagination** - 9 products per page with next/previous navigation and page number buttons
- **📊 Result Statistics** - Shows current page info and total results


### Additional Features
- **🔗 Solr Query Preview** - View the underlying Solr query URL with View/Hide toggle
- **📈 Facet Analytics** - Visual bar charts showing category and brand distribution
- **💾 Statistics Display** - Real-time Solr stats (numFound, start, rows, QTime)
- **🚀 Instant Filter Updates** - All filters update results instantly
- **🔄 Clear All Filters** - Reset all filters with one click

## 📦 Tech Stack

- **React 18** - UI library with hooks for state management
- **Vite** - Lightning-fast build tool and dev server
- **CSS-in-JS** - Inline styles for component-scoped styling
- **Google Fonts** - DM Sans and Space Mono fonts

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
```bash
cd "C/D:Foldername(XYZ)\react-app"
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open in browser:**
The app will be available at `http://localhost:3000` (or the port shown in your terminal)

### Build for Production
```bash
npm run build
```

## 📂 Project Structure

```
react-app/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Project dependencies
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 🎮 How to Use

### Basic Search
1. Type your search query in the search bar (e.g., "OLED", "camera", "5G")
2. Results update automatically or press Enter to search
3. View autocomplete suggestions as you type

### Using Filters
1. **Category** - Click on a category button to filter (e.g., Smartphones, Laptops)
2. **Brand** - Select a brand from the dropdown menu
3. **Price** - Enter minimum and/or maximum price values
4. **Rating** - Click on a star rating to filter by minimum rating
5. **Clear All** - Click "Clear all" button to reset all filters

### Sorting Results
- Use the **Sort** dropdown to arrange results by:
  - Relevance (default)
  - Price: Low → High
  - Price: High → Low
  - Top Rated
  - Name A→Z

### Pagination
- Use the **Prev/Next** buttons to navigate between pages
- Click on specific page numbers to jump to that page

### View Solr Query
- Click **"View Solr Query"** button to see the underlying search query
- Click **"Hide Solr Query"** to collapse the query display

## 📊 Sample Data

The application includes **30 pre-loaded electronics products** across 6 categories:
- **Smartphones** (5 products) - Samsung, Apple, OnePlus, Google, Xiaomi
- **Laptops** (5 products) - Dell, Apple, ASUS, Lenovo, HP
- **Headphones** (5 products) - Sony, Apple, Bose, Sennheiser, JBL
- **Televisions** (5 products) - Samsung, LG, Sony, TCL, Hisense
- **Cameras** (5 products) - Canon, Sony, Nikon, Fujifilm, GoPro
- **Wearables** (5 products) - Apple, Samsung, Garmin, Fitbit, Xiaomi

Each product includes:
- Product ID, name, brand, category
- Price (in PKR currency)
- Star rating (0-5 stars)
- Stock information
- Description
- Multiple tags for search


## ⚙️ Configuration

### Rows Per Page
To change the number of products displayed per page, modify `ROWS_PER_PAGE` constant in App.jsx:
```javascript
const ROWS_PER_PAGE = 9; // Change to desired number
```

### Default Autocomplete Results
To change number of autocomplete suggestions, modify in the `useEffect`:
```javascript
.slice(0, 6) // Change 6 to desired number
```

##  Known Limitations

- Client-side search only (not connected to actual Solr server)
- 30 products in mock database
- Search uses simulated Solr query format
- No persistence/database backend

##  Future Enhancements

- Connect to real Apache Solr instance
- User authentication and saved searches
- Wishlist/cart functionality
- Advanced filters (ratings distribution, stock status)
- Product detail pages
- Search history
- Saved filters/favorites
- Mobile app version

##  License

This project is created as a demonstration application for educational purposes.

## 👨‍💻 Author
Abdul REhman

---

**Made with ⚡ using React + Vite**
