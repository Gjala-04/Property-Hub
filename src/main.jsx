import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search, MapPin, Heart, BedDouble, Bath, Maximize2, SlidersHorizontal,
  Menu, X, Home, MessageCircle, Calculator, ArrowRight, CheckCircle2,
  Send, Building2, ChevronDown, Map, Play, Sparkles
} from "lucide-react";
import "./style.css";

const properties = [
  { id: 1, title: "Modern family villa", location: "Sector  Chandigarh", city: "Chandigarh", price: 12500000, beds: 4, baths: 3, area: 2100, type: "House", tag: "FEATURED", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85", description: "A bright, spacious family home with a landscaped garden, modern kitchen and generous living spaces." },
  { id: 2, title: "Sunlit city apartment", location: "Sector  ag", city: "Mohali", price: 6800000, beds: 3, baths: 2, area: 1450, type: "Apartment", tag: "NEW", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", description: "A well-planned apartment close to everyday conveniences, with an open-plan living and dining area." },
  { id: 3, title: "Contemporary duplex", location: "VIP Road", city: "Zirakpur", price: 8900000, beds: 3, baths: 3, area: 1800, type: "House", tag: "", image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85", description: "A stylish duplex with comfortable bedrooms, natural light and a private terrace." },
  { id: 4, title: "Minimal studio apartment", location: "New Chandigarh", city: "Chandigarh", price: 4200000, beds: 1, baths: 1, area: 780, type: "Apartment", tag: "GREAT VALUE", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85", description: "A compact, thoughtfully designed home ideal for a simple and convenient city lifestyle." },
  { id: 5, title: "Elegant suburban home", location: "Airport Road", city: "Mohali", price: 15800000, beds: 5, baths: 4, area: 2650, type: "House", tag: "", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85", description: "An elegant home with multiple living areas, a large kitchen and space for the whole family." },
  { id: 6, title: "Ready-to-build plot", location: "Sunny Enclave", city: "Mohali", price: 5500000, beds: 0, baths: 0, area: 1200, type: "Plot", tag: "PLOT", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85", description: "A residential plot in a developing neighbourhood, suitable for planning your own home." }
];

const money = (n) => "₹" + (n >= 10000000 ? (n / 10000000).toFixed(2).replace(/0+$/, "").replace(/\\.$/, "") + " Cr" : (n / 100000).toFixed(0) + " Lac");
const formatNumber = (n) => new Intl.NumberFormat("en-IN").format(n);

function App() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All locations");
  const [kind, setKind] = useState("Any property");
  const [maxPrice, setMaxPrice] = useState("Any budget");
  const [favorites, setFavorites] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [loanPrice, setLoanPrice] = useState(7500000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(["Hi! Welcome to PropertyHub. How can our property team help you?"]);

  const filtered = useMemo(() => properties.filter(p => {
    const matchesQuery = (p.title + " " + p.location + " " + p.city).toLowerCase().includes(query.toLowerCase());
    const matchesCity = city === "All locations" || p.city === city;
    const matchesKind = kind === "Any property" || p.type === kind;
    const matchesPrice = maxPrice === "Any budget" || p.price <= Number(maxPrice);
    const matchesSaved = !showSaved || favorites.includes(p.id);
    return matchesQuery && matchesCity && matchesKind && matchesPrice && matchesSaved;
  }), [query, city, kind, maxPrice, showSaved, favorites]);

  const principal = loanPrice * (1 - down / 100);
  const monthlyRate = rate / 1200;
  const months = years * 12;
  const emi = monthlyRate === 0 ? principal / months : principal * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1);

  const toggleFavorite = (id) => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages(old => [...old, message.trim()]);
    setMessage("");
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><Home size={19}/></span>property<span>hub</span></a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <a href="#explore" onClick={() => setMobileMenu(false)}>Explore homes</a>
          <a href="#how" onClick={() => setMobileMenu(false)}>How it works</a>
          <button className="nav-tool" onClick={() => {setShowCalculator(true); setMobileMenu(false)}}><Calculator size={16}/> Mortgage calculator</button>
        </nav>
        <div className="nav-actions">
          <button className="saved-nav" onClick={() => {setShowSaved(!showSaved); document.getElementById("explore")?.scrollIntoView({behavior:"smooth"});}}><Heart size={17} fill={showSaved ? "currentColor" : "none"}/> Saved <span>{favorites.length}</span></button>
          <button className="list-button" onClick={() => setShowChat(true)}>Talk to an agent <ArrowRight size={16}/></button>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">{mobileMenu ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14}/> YOUR NEXT CHAPTER STARTS HERE</div>
            <h1>Find a place<br/>to <em>call home.</em></h1>
            <p>Discover homes, explore neighbourhoods and make your next move with confidence.</p>
            <div className="hero-stats">
              <div><strong>1,200+</strong><small>Homes listed</small></div>
              <div><strong>350+</strong><small>Happy buyers</small></div>
              <div><strong>24/7</strong><small>Expert support</small></div>
            </div>
          </div>
          <div className="hero-image-wrap">
            <img className="hero-image" src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=90" alt="Modern house with garden"/>
            <div className="floating-card"><span className="float-icon"><MapPin size={17}/></span><div><b>Find your happy place</b><small>Homes across the Tricity</small></div></div>
            <div className="image-caption">Thoughtful spaces. Better living.</div>
          </div>
        </section>

        <section className="search-section" id="explore">
          <div className="search-heading"><div><span className="section-kicker">PROPERTY DISCOVERY</span><h2>Find your perfect match</h2></div><span className="result-count">{filtered.length} properties available</span></div>
          <div className="filter-panel">
            <label className="search-input"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search city, neighbourhood or keyword"/></label>
            <label className="select-wrap"><MapPin size={17}/><select value={city} onChange={e => setCity(e.target.value)}><option>All locations</option><option>Chandigarh</option><option>Mohali</option><option>Zirakpur</option></select><ChevronDown size={15}/></label>
            <label className="select-wrap"><Building2 size={17}/><select value={kind} onChange={e => setKind(e.target.value)}><option>Any property</option><option>House</option><option>Apartment</option><option>Plot</option></select><ChevronDown size={15}/></label>
            <label className="select-wrap"><SlidersHorizontal size={17}/><select value={maxPrice} onChange={e => setMaxPrice(e.target.value)}><option value="Any budget">Any budget</option><option value="5000000">Up to ₹50 Lac</option><option value="8000000">Up to ₹80 Lac</option><option value="12000000">Up to ₹1.2 Cr</option><option value="20000000">Up to ₹2 Cr</option></select><ChevronDown size={15}/></label>
            <button className="search-button" onClick={() => setShowSaved(false)}><Search size={17}/> Search homes</button>
          </div>
          <div className="listing-toolbar"><div><span className="dot"></span> Curated homes in Chandigarh, Mohali & beyond</div><button className={showSaved ? "saved-filter active" : "saved-filter"} onClick={() => setShowSaved(!showSaved)}><Heart size={15} fill={showSaved ? "currentColor" : "none"}/>{showSaved ? "Showing saved" : "Show saved homes"}</button></div>
          <div className="property-grid">
            {filtered.map(p => <article className="property-card" key={p.id}>
              <div className="property-photo" onClick={() => setSelected(p)}>
                <img src={p.image} alt={p.title} onError={e => {e.currentTarget.src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80"}}/>
                {p.tag && <span className="property-tag">{p.tag}</span>}
                <button className={favorites.includes(p.id) ? "heart-button liked" : "heart-button"} onClick={e => {e.stopPropagation(); toggleFavorite(p.id)}} aria-label="Save property"><Heart size={18} fill={favorites.includes(p.id) ? "currentColor" : "none"}/></button>
              </div>
              <div className="property-info">
                <div className="price-row"><strong>{money(p.price)}</strong><span>For sale</span></div>
                <h3>{p.title}</h3><p className="location"><MapPin size={14}/>{p.location}, {p.city}</p>
                <div className="property-meta">{p.beds > 0 && <span><BedDouble size={16}/>{p.beds} Beds</span>}{p.baths > 0 && <span><Bath size={16}/>{p.baths} Baths</span>}<span><Maximize2 size={15}/>{formatNumber(p.area)} sq.ft.</span></div>
                <button className="details-link" onClick={() => setSelected(p)}>View property <ArrowRight size={16}/></button>
              </div>
            </article>)}
          </div>
          {filtered.length === 0 && <div className="empty-state"><Home size={32}/><h3>No homes found</h3><p>Try changing your search or filters.</p><button onClick={() => {setQuery("");setCity("All locations");setKind("Any property");setMaxPrice("Any budget");setShowSaved(false)}}>Clear filters</button></div>}
        </section>

        <section className="map-section">
          <div className="map-copy"><span className="section-kicker">EXPLORE THE AREA</span><h2>Location matters.<br/><em>Explore more.</em></h2><p>Get a feel for the neighbourhood before you decide. Explore the Tricity and see where your next home could be.</p><button className="dark-button" onClick={() => setSelected(properties[0])}>Explore a property <ArrowRight size={16}/></button></div>
          <div className="map-art" role="img" aria-label="Illustrated map showing property locations">
            <div className="map-road road-one"></div><div className="map-road road-two"></div><div className="map-road road-three"></div>
            <span className="map-area area-a">CHANDIGARH</span><span className="map-area area-b">MOHALI</span><span className="map-area area-c">ZIRAKPUR</span>
            <span className="map-pin pin-a"><MapPin size={20}/><b>₹1.25 Cr</b></span><span className="map-pin pin-b"><MapPin size={20}/><b>₹68 Lac</b></span><span className="map-pin pin-c"><MapPin size={20}/><b>₹89 Lac</b></span>
            <span className="map-note"><Map size={15}/> Explore neighbourhoods</span>
          </div>
        </section>

        <section className="how-section" id="how"><div className="center-heading"><span className="section-kicker">A BETTER WAY TO MOVE</span><h2>Your journey, made simpler.</h2><p>From the first search to the keys in your hand, we're here to help.</p></div>
          <div className="steps-grid"><div className="step"><span>01</span><div className="step-icon"><Search/></div><h3>Discover homes</h3><p>Find homes that fit your lifestyle, location and budget.</p></div><div className="step"><span>02</span><div className="step-icon"><Map/></div><h3>Explore every detail</h3><p>Review photos, property details and neighbourhood information.</p></div><div className="step"><span>03</span><div className="step-icon"><MessageCircle/></div><h3>Connect with experts</h3><p>Talk to an agent and get help with your next move.</p></div></div>
        </section>

        <section className="cta-section"><div><span className="section-kicker">LET'S FIND YOUR PLACE</span><h2>Good homes make<br/>great beginnings.</h2><p>Have questions? Our property team is ready to help.</p></div><button className="light-button" onClick={() => setShowChat(true)}>Talk to our team <ArrowRight size={17}/></button></section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-icon"><Home size={18}/></span>property<span>hub</span></a><p>Find your place. Make it yours.</p><small>© 2026 PropertyHub. Demo project.</small></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="property-modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setSelected(null)}><X/></button><img src={selected.image} alt={selected.title}/><div className="modal-content"><span className="section-kicker">PROPERTY DETAILS</span><h2>{selected.title}</h2><p className="location"><MapPin size={15}/>{selected.location}, {selected.city}</p><strong className="modal-price">{money(selected.price)}</strong><div className="property-meta">{selected.beds > 0 && <span><BedDouble size={16}/>{selected.beds} Beds</span>}{selected.baths > 0 && <span><Bath size={16}/>{selected.baths} Baths</span>}<span><Maximize2 size={15}/>{formatNumber(selected.area)} sq.ft.</span></div><p>{selected.description}</p><div className="modal-actions"><button className="dark-button" onClick={() => {setSelected(null);setShowChat(true)}}><MessageCircle size={16}/> Contact agent</button><button className="outline-button" onClick={() => toggleFavorite(selected.id)}><Heart size={16} fill={favorites.includes(selected.id) ? "currentColor" : "none"}/>{favorites.includes(selected.id) ? "Saved" : "Save home"}</button></div><div className="tour-placeholder"><Play size={18}/> Virtual tour can be connected here with a Matterport or Kuula embed.</div></div></div></div>}

      {showCalculator && <div className="modal-backdrop" onClick={() => setShowCalculator(false)}><div className="calc-modal" onClick={e => e.stopPropagation()}><button className="close-button" onClick={() => setShowCalculator(false)}><X/></button><span className="section-kicker">PLAN YOUR PURCHASE</span><h2>Mortgage calculator</h2><p className="muted">Adjust the values to estimate your monthly home loan payment.</p><div className="calc-layout"><div className="calc-controls"><label>Property price <b>₹{formatNumber(loanPrice)}</b><input type="range" min="1000000" max="30000000" step="100000" value={loanPrice} onChange={e => setLoanPrice(+e.target.value)}/></label><label>Down payment <b>{down}%</b><input type="range" min="5" max="70" value={down} onChange={e => setDown(+e.target.value)}/></label><label>Interest rate <b>{rate}%</b><input type="range" min="5" max="15" step=".1" value={rate} onChange={e => setRate(+e.target.value)}/></label><label>Loan term <b>{years} years</b><input type="range" min="5" max="30" value={years} onChange={e => setYears(+e.target.value)}/></label></div><div className="emi-result"><span>ESTIMATED MONTHLY EMI</span><strong>₹{formatNumber(Math.round(emi))}</strong><div><small>Loan amount</small><b>₹{formatNumber(Math.round(principal))}</b></div><div><small>Down payment</small><b>₹{formatNumber(Math.round(loanPrice * down / 100))}</b></div><div><small>Total interest</small><b>₹{formatNumber(Math.round(emi * months - principal))}</b></div><p>Illustrative estimate only. Actual loan terms may vary by lender.</p></div></div></div></div>}

      {showChat && <div className="chat-panel"><div className="chat-head"><div><span className="online-dot"></span><b>PropertyHub support</b><small>Usually replies quickly</small></div><button onClick={() => setShowChat(false)}><X/></button></div><div className="chat-messages">{messages.map((m,i) => <div className={i === 0 ? "chat-bubble agent" : "chat-bubble user"} key={i}>{m}</div>)}</div><form className="chat-form" onSubmit={sendMessage}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Write a message..."/><button aria-label="Send message"><Send size={17}/></button></form><div className="chat-disclaimer">Demo chat interface — connect Socket.io for live agent messaging.</div></div>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App/>);