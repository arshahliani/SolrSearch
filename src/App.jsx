import { useState, useEffect, useCallback, useRef } from "react";

// ─── Mock Data (mirrors our Solr products.csv) ───────────────────────────────
const PRODUCTS = [
  { id:"P001", name:"Samsung Galaxy S24 Ultra",    category:"Smartphones",  brand:"Samsung",    price:299999, rating:4.8, stock:150, description:"Latest flagship with 200MP camera, AI features, and S-Pen support",                    tags:["smartphone","android","5g","camera","flagship"] },
  { id:"P002", name:"Apple iPhone 15 Pro Max",      category:"Smartphones",  brand:"Apple",      price:349999, rating:4.9, stock:89,  description:"Premium iPhone with titanium design, A17 Pro chip, and ProRes video",                   tags:["smartphone","ios","5g","camera","premium"] },
  { id:"P003", name:"OnePlus 12",                   category:"Smartphones",  brand:"OnePlus",    price:149999, rating:4.6, stock:200, description:"Flagship killer with Snapdragon 8 Gen 3 and 100W charging",                             tags:["smartphone","android","5g","fast-charging"] },
  { id:"P004", name:"Google Pixel 8 Pro",           category:"Smartphones",  brand:"Google",     price:199999, rating:4.7, stock:120, description:"Pure Android experience with best-in-class computational photography",                  tags:["smartphone","android","ai","camera"] },
  { id:"P005", name:"Xiaomi 14 Pro",                category:"Smartphones",  brand:"Xiaomi",     price:129999, rating:4.5, stock:175, description:"Leica optics with powerful Snapdragon processor",                                       tags:["smartphone","android","camera","5g"] },
  { id:"P006", name:"Dell XPS 15",                  category:"Laptops",      brand:"Dell",       price:249999, rating:4.7, stock:60,  description:"Premium laptop with OLED display and Intel Core i9",                                    tags:["laptop","windows","oled","premium"] },
  { id:"P007", name:"MacBook Pro 16 M3 Max",        category:"Laptops",      brand:"Apple",      price:449999, rating:4.9, stock:45,  description:"Most powerful MacBook with M3 Max chip and Liquid Retina XDR",                         tags:["laptop","macos","m3","professional"] },
  { id:"P008", name:"ASUS ROG Zephyrus G16",        category:"Laptops",      brand:"ASUS",       price:289999, rating:4.6, stock:55,  description:"Gaming laptop with RTX 4090 and 240Hz display",                                       tags:["laptop","gaming","nvidia","high-performance"] },
  { id:"P009", name:"Lenovo ThinkPad X1 Carbon",    category:"Laptops",      brand:"Lenovo",     price:199999, rating:4.5, stock:80,  description:"Ultra-light business laptop with military-grade durability",                            tags:["laptop","business","windows","ultralight"] },
  { id:"P010", name:"HP Spectre x360",              category:"Laptops",      brand:"HP",         price:179999, rating:4.4, stock:95,  description:"2-in-1 convertible with OLED touch display",                                           tags:["laptop","2in1","oled","windows"] },
  { id:"P011", name:"Sony WH-1000XM5",              category:"Headphones",   brand:"Sony",       price:79999,  rating:4.8, stock:300, description:"Industry-leading noise cancellation with 30hr battery",                                tags:["headphones","wireless","anc","premium"] },
  { id:"P012", name:"Apple AirPods Pro 2",          category:"Headphones",   brand:"Apple",      price:59999,  rating:4.7, stock:250, description:"Advanced ANC with Adaptive Audio and USB-C charging",                                  tags:["headphones","wireless","anc","earbuds"] },
  { id:"P013", name:"Bose QuietComfort 45",         category:"Headphones",   brand:"Bose",       price:69999,  rating:4.6, stock:180, description:"Exceptional noise cancellation with comfortable design",                               tags:["headphones","wireless","anc"] },
  { id:"P014", name:"Sennheiser Momentum 4",        category:"Headphones",   brand:"Sennheiser", price:59999,  rating:4.5, stock:140, description:"60-hour battery with adaptive noise cancellation",                                     tags:["headphones","wireless","anc","hifi"] },
  { id:"P015", name:"JBL Tour Pro 2",               category:"Headphones",   brand:"JBL",        price:39999,  rating:4.3, stock:220, description:"Smart charging case with display and ANC",                                             tags:["headphones","wireless","anc","earbuds"] },
  { id:"P016", name:"Samsung 65 QLED 4K TV",        category:"Televisions",  brand:"Samsung",    price:189999, rating:4.6, stock:40,  description:"Neo QLED with quantum dot technology and 120Hz",                                      tags:["tv","4k","qled","smart"] },
  { id:"P017", name:"LG C3 65 OLED TV",             category:"Televisions",  brand:"LG",         price:229999, rating:4.9, stock:35,  description:"Perfect blacks with OLED evo panel and G-Sync",                                       tags:["tv","4k","oled","gaming"] },
  { id:"P018", name:"Sony Bravia XR A95L",          category:"Televisions",  brand:"Sony",       price:299999, rating:4.8, stock:25,  description:"QD-OLED panel with cognitive intelligence processing",                                tags:["tv","4k","oled","premium"] },
  { id:"P019", name:"TCL 6-Series 65 TV",           category:"Televisions",  brand:"TCL",        price:89999,  rating:4.4, stock:75,  description:"Mini-LED with Dolby Vision IQ and gaming features",                                  tags:["tv","4k","mini-led","smart"] },
  { id:"P020", name:"Hisense U8K 65 TV",            category:"Televisions",  brand:"Hisense",    price:119999, rating:4.5, stock:60,  description:"ULED X with 1500-nit brightness and 144Hz panel",                                    tags:["tv","4k","mini-led","gaming"] },
  { id:"P021", name:"Canon EOS R6 Mark II",         category:"Cameras",      brand:"Canon",      price:279999, rating:4.8, stock:30,  description:"40fps burst, IBIS, and dual pixel autofocus",                                         tags:["camera","mirrorless","full-frame","professional"] },
  { id:"P022", name:"Sony Alpha A7 IV",             category:"Cameras",      brand:"Sony",       price:249999, rating:4.7, stock:40,  description:"33MP BSI sensor with 10fps burst and 4K 60p",                                         tags:["camera","mirrorless","full-frame","video"] },
  { id:"P023", name:"Nikon Z8",                     category:"Cameras",      brand:"Nikon",      price:349999, rating:4.8, stock:25,  description:"45MP stacked BSI sensor with 8K video recording",                                     tags:["camera","mirrorless","full-frame","professional"] },
  { id:"P024", name:"Fujifilm X-T5",                category:"Cameras",      brand:"Fujifilm",   price:229999, rating:4.6, stock:50,  description:"40MP APS-C with classic film simulations",                                            tags:["camera","mirrorless","aps-c","photography"] },
  { id:"P025", name:"GoPro Hero 12",                category:"Cameras",      brand:"GoPro",      price:59999,  rating:4.5, stock:200, description:"5.3K video with HyperSmooth 6.0 stabilization",                                      tags:["camera","action","waterproof","4k"] },
  { id:"P026", name:"Apple Watch Ultra 2",          category:"Wearables",    brand:"Apple",      price:129999, rating:4.8, stock:100, description:"Titanium case with precision GPS and 60hr battery",                                   tags:["smartwatch","apple","fitness","premium"] },
  { id:"P027", name:"Samsung Galaxy Watch 6 Classic",category:"Wearables",  brand:"Samsung",    price:79999,  rating:4.5, stock:130, description:"Rotating bezel with comprehensive health monitoring",                                  tags:["smartwatch","android","fitness","health"] },
  { id:"P028", name:"Garmin Fenix 7X Pro",          category:"Wearables",    brand:"Garmin",     price:99999,  rating:4.7, stock:80,  description:"Multisport GPS with solar charging and mapping",                                      tags:["smartwatch","gps","outdoor","fitness"] },
  { id:"P029", name:"Fitbit Sense 2",               category:"Wearables",    brand:"Fitbit",     price:39999,  rating:4.2, stock:200, description:"Stress management and ECG with 6-day battery",                                       tags:["smartwatch","fitness","health","ecg"] },
  { id:"P030", name:"Xiaomi Smart Band 8 Pro",      category:"Wearables",    brand:"Xiaomi",     price:14999,  rating:4.3, stock:350, description:"AMOLED display with GPS and 14-day battery",                                         tags:["fitness-band","health","budget","amoled"] },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];
const BRANDS     = ["All", ...new Set(PRODUCTS.map(p => p.brand))];
const ROWS_PER_PAGE = 9;

// ─── Utility: highlight matching text ────────────────────────────────────────
function highlight(text, query) {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part)
      ? <mark key={i} style={{ background:"#ff6b35", color:"#fff", borderRadius:"2px", padding:"0 2px" }}>{part}</mark>
      : part
  );
}

// ─── Solr Query Preview ───────────────────────────────────────────────────────
function buildSolrQuery({ query, category, brand, minPrice, maxPrice, minRating, sortBy, page }) {
  const params = [];
  const q = query.trim() || "*:*";
  params.push(`q=${encodeURIComponent(q)}`);
  const fqs = [];
  if (category && category !== "All")  fqs.push(`category:"${category}"`);
  if (brand    && brand    !== "All")  fqs.push(`brand:"${brand}"`);
  // Convert user input (PKR) to cents for query
  const minPriceNum = minPrice && minPrice.trim() !== "" ? Number(minPrice) * 100 : null;
  const maxPriceNum = maxPrice && maxPrice.trim() !== "" ? Number(maxPrice) * 100 : null;
  if (minPriceNum !== null || maxPriceNum !== null) {
    fqs.push(`price:[${minPriceNum||0} TO ${maxPriceNum||"*"}]`);
  }
  if (minRating)                       fqs.push(`rating:[${minRating} TO *]`);
  fqs.forEach(f => params.push(`fq=${encodeURIComponent(f)}`));
  params.push(`sort=${sortBy || "score desc"}`);
  params.push(`start=${page * ROWS_PER_PAGE}`);
  params.push(`rows=${ROWS_PER_PAGE}`);
  params.push(`facet=true&facet.field=category&facet.field=brand`);
  params.push(`hl=true&hl.fl=name,description`);
  params.push(`wt=json&indent=true`);
  return `http://localhost:8983/solr/electronics/select?${params.join("&")}`;
}

// ─── Search Engine (client-side Solr simulation) ─────────────────────────────
function solrSearch(products, { query, category, brand, minPrice, maxPrice, minRating, sortBy }) {
  let results = [...products];
  const q = query.trim().toLowerCase();
  if (q) {
    results = results.filter(p => {
      const haystack = `${p.name} ${p.description} ${p.brand} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
      return q.split(/\s+/).every(word => haystack.includes(word));
    });
    // Simple TF-IDF-like scoring: name matches rank higher
    results.sort((a, b) => {
      const aName = a.name.toLowerCase().includes(q) ? 2 : 0;
      const bName = b.name.toLowerCase().includes(q) ? 2 : 0;
      return bName - aName;
    });
  }
  if (category && category !== "All") results = results.filter(p => p.category === category);
  if (brand    && brand    !== "All") results = results.filter(p => p.brand === brand);
  
  // Price range filtering - convert user input (PKR) to cents for comparison
  const minPriceNum = minPrice && minPrice.trim() !== "" ? Number(minPrice) * 100 : null;
  const maxPriceNum = maxPrice && maxPrice.trim() !== "" ? Number(maxPrice) * 100 : null;
  
  if (minPriceNum !== null && !isNaN(minPriceNum)) {
    results = results.filter(p => p.price >= minPriceNum);
  }
  if (maxPriceNum !== null && !isNaN(maxPriceNum)) {
    results = results.filter(p => p.price <= maxPriceNum);
  }
  
  if (minRating) results = results.filter(p => p.rating >= Number(minRating));
  if (sortBy === "price asc")   results.sort((a,b) => a.price - b.price);
  if (sortBy === "price desc")  results.sort((a,b) => b.price - a.price);
  if (sortBy === "rating desc") results.sort((a,b) => b.rating - a.rating);
  if (sortBy === "name asc")    results.sort((a,b) => a.name.localeCompare(b.name));

  // Facets
  const facetCategory = {};
  const facetBrand    = {};
  results.forEach(p => {
    facetCategory[p.category] = (facetCategory[p.category] || 0) + 1;
    facetBrand[p.brand]       = (facetBrand[p.brand]       || 0) + 1;
  });

  return { results, total: results.length, facetCategory, facetBrand };
}

// ─── Star Rating ──────────────────────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span style={{ color:"#ff9800", fontSize:"15px", letterSpacing:"2px" }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5-Math.floor(rating))}
      <span style={{ color:"#aaa", marginLeft:"6px", fontSize:"13px", fontWeight:"600" }}>{rating}</span>
    </span>
  );
}

// ─── Price Formatter ──────────────────────────────────────────────────────────
const fmt = n => "PKR " + (n/100).toLocaleString("en-PK");

// ─── Category Icon ────────────────────────────────────────────────────────────
function CatIcon({ cat }) {
  const icons = { Smartphones:"📱", Laptops:"💻", Headphones:"🎧", Televisions:"📺", Cameras:"📷", Wearables:"⌚" };
  return <span>{icons[cat] || "🔌"}</span>;
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [query,      setQuery]     = useState("");
  const [inputVal,   setInputVal]  = useState("");
  const [category,   setCategory]  = useState("All");
  const [brand,      setBrand]     = useState("All");
  const [minPrice,   setMinPrice]  = useState("");
  const [maxPrice,   setMaxPrice]  = useState("");
  const [minRating,  setMinRating] = useState("");
  const [sortBy,     setSortBy]    = useState("score desc");
  const [page,       setPage]      = useState(0);
  const [showQuery,  setShowQuery] = useState(false);
  const [suggestions,setSuggestions] = useState([]);
  const [showSugg,   setShowSugg]  = useState(false);
  const inputRef = useRef(null);

  // Autocomplete
  useEffect(() => {
    if (inputVal.length < 2) { setSuggestions([]); return; }
    const v = inputVal.toLowerCase();
    const matches = PRODUCTS
      .filter(p => p.name.toLowerCase().includes(v) || p.brand.toLowerCase().includes(v))
      .slice(0, 6)
      .map(p => ({ id: p.id, name: p.name, cat: p.category }));
    setSuggestions(matches);
  }, [inputVal]);

  const doSearch = useCallback((q) => {
    setQuery(q);
    setPage(0);
    setShowSugg(false);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") doSearch(inputVal);
    if (e.key === "Escape") setShowSugg(false);
  };

  const params = { query, category, brand, minPrice, maxPrice, minRating, sortBy, page };
  const { results, total, facetCategory, facetBrand } = solrSearch(PRODUCTS, params);
  const pageResults = results.slice(page * ROWS_PER_PAGE, (page+1) * ROWS_PER_PAGE);
  const totalPages  = Math.ceil(total / ROWS_PER_PAGE);
  const solrUrl     = buildSolrQuery(params);

  const clearFilters = () => {
    setQuery(""); setInputVal(""); setCategory("All"); setBrand("All");
    setMinPrice(""); setMaxPrice(""); setMinRating(""); setSortBy("score desc"); setPage(0);
  };

  // ─── RENDER ───────────────────────────────────────────────────────────────
  return (
    <div style={{ fontFamily:"'DM Sans', 'Helvetica Neue', sans-serif", background:"#0f1419", minHeight:"100vh", color:"#ffffff" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 8px; } ::-webkit-scrollbar-track { background:#1a1f26; } ::-webkit-scrollbar-thumb { background:#ff6b35; border-radius:4px; }
        button { cursor:pointer; border:none; outline:none; }
        input, select { outline:none; }
        .card-hover { transition: transform 0.2s, box-shadow 0.2s; }
        .card-hover:hover { transform:translateY(-4px); box-shadow:0 16px 40px rgba(255,107,53,0.25); }
        .chip:hover { background:#ff6b35 !important; color:#fff !important; transform: scale(1.02); transition: all 0.2s; }
        mark { background:#ff6b35; color:#fff; border-radius:3px; padding:0 4px; font-weight:600; }
      `}</style>

      {/* ── Header ── */}
      <header style={{ background:"linear-gradient(135deg, #1a2332 0%, #0f1419 100%)", borderBottom:"2px solid #ff6b35", padding:"20px 0px", position:"sticky", top:0, zIndex:100, boxShadow:"0 4px 12px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth:"1600px", margin:"0 auto", display:"flex", alignItems:"center", gap:"20px", flexWrap:"wrap", paddingLeft:"0px", paddingRight:"24px" }}>
          <div>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"28px", fontWeight:"700", color:"#ff6b35", letterSpacing:"-0.5px" }}>
              ⚡ SolrSearch
            </div>
            <div style={{ fontSize:"13px", color:"#888", fontFamily:"'Space Mono',monospace" }}>Apache Solr · Electronics Catalog</div>
          </div>

          {/* Search Bar */}
          <div style={{ flex:1, minWidth:"320px", position:"relative" }}>
            <div style={{ display:"flex", background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"10px", overflow:"hidden", boxShadow:"0 4px 12px rgba(0,0,0,0.2)" }}>
              <input
                ref={inputRef}
                value={inputVal}
                onChange={e => { setInputVal(e.target.value); setShowSugg(true); }}
                onKeyDown={handleKeyDown}
                onBlur={() => setTimeout(() => setShowSugg(false), 150)}
                onFocus={() => inputVal.length>=2 && setShowSugg(true)}
                placeholder="Search products... (try: OLED, camera, 5G)"
                style={{ flex:1, padding:"14px 16px", background:"transparent", color:"#ffffff", fontSize:"15px", border:"none", fontWeight:"500" }}
              />
              <button onClick={() => doSearch(inputVal)} style={{ padding:"0 18px", background:"#ff6b35", color:"#fff", fontSize:"16px", fontWeight:"600", transition:"all 0.2s", hover:{background:"#ff5520"} }}>🔍</button>
            </div>
            {/* Autocomplete Dropdown */}
            {showSugg && suggestions.length > 0 && (
              <div style={{ position:"absolute", top:"calc(100%+4px)", left:0, right:0, background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"8px", zIndex:200, marginTop:"4px", overflow:"hidden", boxShadow:"0 12px 32px rgba(0,0,0,0.4)" }}>
                {suggestions.map(s => (
                  <div key={s.id} onClick={() => { setInputVal(s.name); doSearch(s.name); }} style={{ padding:"12px 16px", cursor:"pointer", borderBottom:"1px solid #2d3e52", display:"flex", justifyContent:"space-between", alignItems:"center" }}
                    onMouseEnter={e => e.currentTarget.style.background="#252e3a"}
                    onMouseLeave={e => e.currentTarget.style.background="transparent"}>
                    <span style={{ fontSize:"15px" }}><CatIcon cat={s.cat} /> {s.name}</span>
                    <span style={{ fontSize:"12px", color:"#888", background:"#0f1419", padding:"3px 10px", borderRadius:"4px" }}>{s.cat}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sort */}
          <select value={sortBy} onChange={e => { setSortBy(e.target.value); setPage(0); }}
            style={{ padding:"12px 14px", background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"8px", color:"#ffffff", fontSize:"15px", fontWeight:"500", minWidth:"180px" }}>
            <option value="score desc">Relevance</option>
            <option value="price asc">Price: Low → High</option>
            <option value="price desc">Price: High → Low</option>
            <option value="rating desc">Top Rated</option>
            <option value="name asc">Name A→Z</option>
          </select>

          <button onClick={() => setShowQuery(!showQuery)}
            style={{ padding:"12px 16px", background:showQuery?"#ff6b35":"#1a2332", color:showQuery?"#fff":"#aaa", borderRadius:"8px", fontSize:"14px", fontFamily:"'Space Mono',monospace", border:"2px solid " + (showQuery?"#ff6b35":"#2d3e52"), fontWeight:"600" }}>
            {showQuery ? "Hide" : "View"} Solr Query
          </button>
        </div>

        {/* Solr Query Display */}
        {showQuery && (
          <div style={{ maxWidth:"1600px", margin:"16px auto 0", background:"#0f1419", border:"2px solid #ff6b35", borderRadius:"8px", padding:"16px 20px" }}>
            <div style={{ fontSize:"12px", color:"#ff6b35", fontFamily:"'Space Mono',monospace", marginBottom:"8px", fontWeight:"600" }}>SOLR QUERY URL</div>
            <code style={{ fontSize:"13px", color:"#4caf50", wordBreak:"break-all", fontFamily:"'Space Mono',monospace" }}>{solrUrl}</code>
          </div>
        )}
      </header>

      <div style={{ maxWidth:"1600px", margin:"0 auto", padding:"24px 0", display:"flex", gap:"0px", minHeight:"calc(100vh - 100px)" }}>

        {/* ── Sidebar Filters ── */}
        <aside style={{ width:"320px", flexShrink:0, background:"linear-gradient(180deg, #1a2332 0%, #0f1419 100%)", borderRight:"2px solid #2d3e52", paddingRight:"24px", paddingLeft:"24px", paddingTop:"24px", paddingBottom:"24px" }}>
          <div style={{ background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"12px", padding:"22px", marginBottom:"20px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"18px" }}>
              <span style={{ fontWeight:"700", fontSize:"16px", color:"#ff6b35" }}>FILTERS</span>
              <button onClick={clearFilters} style={{ fontSize:"13px", color:"#888", background:"#0f1419", padding:"5px 10px", borderRadius:"4px", fontWeight:"600", border:"1px solid #2d3e52" }}>Clear all</button>
            </div>

            {/* Category Filter */}
            <div style={{ marginBottom:"20px" }}>
              <div style={{ fontSize:"14px", color:"#ff6b35", marginBottom:"12px", fontFamily:"'Space Mono',monospace", fontWeight:"700" }}>CATEGORY</div>
              {CATEGORIES.map(c => (
                <button key={c} onClick={() => { setCategory(c); setPage(0); }} className="chip"
                  style={{ display:"flex", justifyContent:"space-between", width:"100%", padding:"10px 12px", borderRadius:"6px", marginBottom:"5px", background: category===c ? "#ff6b35" : "#0f1419", color: category===c ? "#fff" : "#aaa", fontSize:"14px", textAlign:"left", fontWeight:"500", border:"1px solid " + (category===c ? "#ff6b35" : "#2d3e52"), transition:"all 0.2s" }}>
                  <span>{c === "All" ? "All Categories" : <><CatIcon cat={c}/> {c}</>}</span>
                  {c !== "All" && <span style={{ fontSize:"12px", opacity:0.7 }}>{facetCategory[c] || 0}</span>}
                </button>
              ))}
            </div>

            {/* Brand Filter */}
            <div style={{ marginBottom:"20px" }}>
              <div style={{ fontSize:"14px", color:"#ff6b35", marginBottom:"12px", fontFamily:"'Space Mono',monospace", fontWeight:"700" }}>BRAND</div>
              <select value={brand} onChange={e => { setBrand(e.target.value); setPage(0); }}
                style={{ width:"100%", padding:"10px 12px", background:"#0f1419", border:"2px solid #2d3e52", borderRadius:"6px", color:"#ffffff", fontSize:"14px", fontWeight:"500" }}>
                {BRANDS.map(b => (
                  <option key={b} value={b}>{b}{b!=="All" ? ` (${facetBrand[b]||0})`:""}</option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div style={{ marginBottom:"20px" }}>
              <div style={{ fontSize:"14px", color:"#ff6b35", marginBottom:"12px", fontFamily:"'Space Mono',monospace", fontWeight:"700" }}>PRICE (PKR)</div>
              <div style={{ display:"flex", gap:"10px", width:"100%" }}>
                <div style={{ flex:1 }}>
                  <input placeholder="Min (e.g. 50000)" value={minPrice} onChange={e=>{ setMinPrice(e.target.value); setPage(0); }} type="number"
                    style={{ width:"100%", padding:"10px 12px", background:"#0f1419", border:"2px solid #2d3e52", borderRadius:"6px", color:"#ffffff", fontSize:"14px", fontWeight:"500" }}/>
                </div>
                <div style={{ flex:1 }}>
                  <input placeholder="Max (e.g. 300000)" value={maxPrice} onChange={e=>{ setMaxPrice(e.target.value); setPage(0); }} type="number"
                    style={{ width:"100%", padding:"10px 12px", background:"#0f1419", border:"2px solid #2d3e52", borderRadius:"6px", color:"#ffffff", fontSize:"14px", fontWeight:"500" }}/>
                </div>
              </div>
            </div>

            {/* Min Rating */}
            <div>
              <div style={{ fontSize:"14px", color:"#ff6b35", marginBottom:"12px", fontFamily:"'Space Mono',monospace", fontWeight:"700" }}>MIN RATING</div>
              {[4.8, 4.5, 4.3, 4.0].map(r => (
                <button key={r} onClick={() => setMinRating(minRating==r?"":r)} className="chip"
                  style={{ display:"block", width:"100%", padding:"10px 12px", borderRadius:"6px", marginBottom:"5px", background:minRating==r?"#ff6b35":"#0f1419", color:minRating==r?"#fff":"#aaa", fontSize:"14px", textAlign:"left", fontWeight:"500", border:"1px solid " + (minRating==r ? "#ff6b35" : "#2d3e52"), transition:"all 0.2s" }}>
                  {"★".repeat(Math.floor(r))} {r}+
                </button>
              ))}
            </div>
          </div>

          {/* Stats Box */}
          <div style={{ background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"12px", padding:"18px" }}>
            <div style={{ fontSize:"13px", color:"#ff6b35", marginBottom:"12px", fontFamily:"'Space Mono',monospace", fontWeight:"700" }}>SOLR STATS</div>
            {[
              ["numFound", total],
              ["start",    page * ROWS_PER_PAGE],
              ["rows",     Math.min(ROWS_PER_PAGE, total - page*ROWS_PER_PAGE)],
              ["QTime",    "~" + (Math.random()*5+1).toFixed(0) + "ms"],
            ].map(([k,v]) => (
              <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:"14px", marginBottom:"8px" }}>
                <span style={{ color:"#888", fontFamily:"'Space Mono',monospace" }}>{k}</span>
                <span style={{ color:"#4caf50", fontFamily:"'Space Mono',monospace", fontWeight:"600" }}>{v}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* ── Results ── */}
        <main style={{ flex:1, paddingLeft:"24px", paddingRight:"24px" }}>
          {/* Result Count */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
            <div style={{ fontSize:"18px", color:"#aaa", fontWeight:"500" }}>
              {query ? <><span style={{color:"#ff6b35",fontWeight:"700"}}>{total}</span> results for "<span style={{color:"#ffffff", fontWeight:"700"}}>{query}</span>"</> : <><span style={{color:"#ff6b35",fontWeight:"700"}}>{total}</span> products</>}
            </div>
            <div style={{ fontSize:"14px", color:"#666", fontFamily:"'Space Mono',monospace", fontWeight:"500" }}>
              Page {page+1} / {totalPages||1}
            </div>
          </div>

          {/* Product Grid */}
          {pageResults.length === 0 ? (
            <div style={{ textAlign:"center", padding:"100px 20px", color:"#666" }}>
              <div style={{ fontSize:"64px", marginBottom:"20px" }}>🔍</div>
              <div style={{ fontSize:"24px", marginBottom:"12px", fontWeight:"600", color:"#fff" }}>No results found</div>
              <div style={{ fontSize:"16px" }}>Try different keywords or clear filters</div>
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:"20px" }}>
              {pageResults.map(p => (
                <div key={p.id} className="card-hover" style={{ background:"linear-gradient(135deg, #1a2332 0%, #0f1419 100%)", border:"2px solid #2d3e52", borderRadius:"12px", padding:"20px", position:"relative", overflow:"hidden" }}>
                  {/* Category accent */}
                  <div style={{ position:"absolute", top:0, left:0, right:0, height:"4px", background:"linear-gradient(90deg,#ff6b35,#ff9800)" }}/>

                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"14px" }}>
                    <span style={{ fontSize:"32px" }}><CatIcon cat={p.category}/></span>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:"18px", fontWeight:"700", color:"#ff6b35" }}>{fmt(p.price)}</div>
                      <Stars rating={p.rating}/>
                    </div>
                  </div>

                  <div style={{ fontWeight:"700", fontSize:"16px", marginBottom:"8px", lineHeight:"1.4", color:"#ffffff" }}>
                    {highlight(p.name, query)}
                  </div>

                  <div style={{ fontSize:"14px", color:"#aaa", marginBottom:"12px", lineHeight:"1.6" }}>
                    {highlight(p.description, query)}
                  </div>

                  <div style={{ display:"flex", flexWrap:"wrap", gap:"6px", marginBottom:"14px" }}>
                    {p.tags.slice(0,4).map(t => (
                      <span key={t} style={{ fontSize:"12px", padding:"4px 10px", background:"#0f1419", borderRadius:"4px", color:"#4caf50", fontFamily:"'Space Mono',monospace", border:"1px solid #2d3e52" }}>{t}</span>
                    ))}
                  </div>

                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:"1px solid #2d3e52", paddingTop:"12px" }}>
                    <span style={{ fontSize:"14px", color:"#aaa" }}>
                      <span style={{ color:"#ffffff", fontWeight:"600" }}>{p.brand}</span> · {p.category}
                    </span>
                    <span style={{ fontSize:"12px", color: p.stock>100?"#4caf50":p.stock>30?"#ff9800":"#f44336", fontWeight:"600" }}>
                      {p.stock > 100 ? "In Stock" : p.stock > 30 ? `${p.stock} left` : "Low Stock"}
                    </span>
                  </div>

                  <div style={{ position:"absolute", bottom:"10px", right:"14px", fontSize:"11px", color:"#555", fontFamily:"'Space Mono',monospace" }}>
                    {p.id}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:"10px", marginTop:"36px" }}>
              <button onClick={() => setPage(p=>Math.max(0,p-1))} disabled={page===0}
                style={{ padding:"10px 18px", background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"8px", color:page===0?"#555":"#aaa", fontSize:"14px", fontWeight:"600" }}>
                ← Prev
              </button>
              {Array.from({length:totalPages}, (_,i) => (
                <button key={i} onClick={() => setPage(i)}
                  style={{ width:"42px", height:"42px", borderRadius:"8px", border:"2px solid", borderColor:page===i?"#ff6b35":"#2d3e52", background:page===i?"#ff6b35":"#1a2332", color:page===i?"#fff":"#aaa", fontSize:"14px", fontWeight:"600" }}>
                  {i+1}
                </button>
              ))}
              <button onClick={() => setPage(p=>Math.min(totalPages-1,p+1))} disabled={page===totalPages-1}
                style={{ padding:"10px 18px", background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"8px", color:page===totalPages-1?"#555":"#aaa", fontSize:"14px", fontWeight:"600" }}>
                Next →
              </button>
            </div>
          )}

          {/* Facet Summary */}
          {Object.keys(facetCategory).length > 0 && (
            <div style={{ marginTop:"36px", background:"#1a2332", border:"2px solid #2d3e52", borderRadius:"12px", padding:"24px" }}>
              <div style={{ fontSize:"13px", color:"#ff6b35", fontFamily:"'Space Mono',monospace", marginBottom:"16px", fontWeight:"700" }}>
                SOLR FACET RESULTS
              </div>
              <div style={{ display:"flex", gap:"40px", flexWrap:"wrap" }}>
                <div>
                  <div style={{ fontSize:"14px", color:"#fff", marginBottom:"12px", fontWeight:"600" }}>Category Facets</div>
                  {Object.entries(facetCategory).map(([k,v]) => (
                    <div key={k} style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"8px" }}>
                      <div style={{ height:"8px", background:"#ff6b35", borderRadius:"3px", width: `${(v/total)*100}px`, maxWidth:"100px" }}/>
                      <span style={{ fontSize:"14px", color:"#aaa" }}>{k}</span>
                      <span style={{ fontSize:"13px", color:"#666", fontFamily:"'Space Mono',monospace", fontWeight:"600" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize:"14px", color:"#fff", marginBottom:"12px", fontWeight:"600" }}>Brand Facets</div>
                  {Object.entries(facetBrand).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v]) => (
                    <div key={k} style={{ display:"flex", alignItems:"center", gap:"10px", marginBottom:"8px" }}>
                      <div style={{ height:"8px", background:"#4caf50", borderRadius:"3px", width:`${(v/total)*100}px` }}/>
                      <span style={{ fontSize:"14px", color:"#aaa" }}>{k}</span>
                      <span style={{ fontSize:"13px", color:"#666", fontFamily:"'Space Mono',monospace", fontWeight:"600" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
