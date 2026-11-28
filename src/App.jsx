import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [showForm, setShowForm] = useState(false);
  const [language, setLanguage] = useState('Kannada');
  const [genre, setGenre] = useState('Comedy');
  const [budget, setBudget] = useState('300');
  const [content, setContent] = useState('Movies');
  const [recommendations, setRecommendations] = useState([]);
  const [mySubscriptions, setMySubscriptions] = useState(() => {
  const saved = localStorage.getItem("streamwiseSubscriptions");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem(
    "streamwiseSubscriptions",
    JSON.stringify(mySubscriptions)
  );
}, [mySubscriptions]);
  const [selectedSubscription, setSelectedSubscription] = useState("Netflix");
  const [customLanguage, setCustomLanguage] = useState(""); 
  const [compareFirst, setCompareFirst] = useState("Netflix");
  const [compareSecond, setCompareSecond] = useState("ZEE5");
 const platforms = [
  {
    name: 'Netflix',
    price: 199,
    languages: ['English', 'Hindi'],
    genres: ['Comedy', 'Romance', 'Thriller'],
    type: ['Movies', 'Series']
  },
  {
    name: 'Prime Video',
    price: 299,
    languages: ['English', 'Hindi', 'Kannada'],
    genres: ['Comedy', 'Romance', 'Action'],
    type: ['Movies', 'Series']
  },
  {
    name: 'JioHotstar',
    price: 149,
    languages: ['English', 'Hindi', 'Kannada'],
    genres: ['Comedy', 'Romance', 'Action', 'Thriller'],
    type: ['Movies', 'Series']
  },
  {
    name: 'ZEE5',
    price: 99,
    languages: ['Hindi', 'Kannada'],
    genres: ['Comedy', 'Romance', 'Thriller'],
    type: ['Movies', 'Series']
  }
];
const selectedPlan = platforms.find(
  p => p.name === selectedSubscription
);

const monthlyTotal = mySubscriptions.reduce(
  (total, item) => total + item.price, 0
);

const yearlyTotal = monthlyTotal * 12;
const firstPlatform = platforms.find(
  p => p.name === compareFirst
);

const secondPlatform = platforms.find(
  p => p.name === compareSecond
);
  function handleSubmit(e) {
  e.preventDefault();

  const userBudget = Number(budget);
  const selectedLanguage =
  language === "Other" ? customLanguage.trim() : language;

  const results = platforms.map(platform => {
    let score = 0;

   if (
  selectedLanguage &&
  platform.languages.some(
    lang => lang.toLowerCase() === selectedLanguage.toLowerCase()
  )
) {
  score += 35;
}

    if (platform.genres.includes(genre)) {
      score += 35;
    }

    if (
      content === 'Both' ||
      platform.type.includes(content)
    ) {
      score += 15;
    }

    const affordable = platform.price <= userBudget;

    if (affordable) {
      score += 15;
    }

    return {
      ...platform,
      score,
      affordable,
      yearlyCost: platform.price * 12
    };
  });

  results.sort((a, b) => b.score - a.score);

  setRecommendations(results);
}
  return (
    <div className="app">

      <nav className="navbar">
        <h2>🎬 StreamWise</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#platforms">Platforms</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      <section className="hero" id="home">
        <p className="tagline">YOUR PERSONAL OTT COMPANION</p>

        <h1>
          Stop Scrolling.<br />
          Start <span>Streaming Smart.</span>
        </h1>

        <p className="description">
          Find the perfect OTT subscription for your
          entertainment, preferences and budget.
        </p>

        <button
          className="start-btn"
          onClick={() => {
            setShowForm(true);
            setRecommendations([]);
          }}
        >
          Discover My Best OTT →
        </button>
      </section>

      {showForm && (
        <section className="preference-section">
          <h2>Let's Find Your Perfect OTT!</h2>

          <p>Tell us what you love watching.</p>

          <form onSubmit={handleSubmit}>

            <label>Favourite Language</label>
           <select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>
  <option value="English">English</option>
  <option value="Hindi">Hindi</option>
  <option value="Kannada">Kannada</option>
  <option value="Other">Other (Enter your language)</option>
</select>

{language === "Other" && (
  <input
    type="text"
    placeholder="Enter your preferred language"
    value={customLanguage}
    onChange={(e) => setCustomLanguage(e.target.value)}
  />
)}
            <label>Favourite Genre</label>
            <select
              value={genre}
              onChange={e => setGenre(e.target.value)}
            >
              <option>Comedy</option>
              <option>Romance</option>
              <option>Thriller</option>
              <option>Action</option>
            </select>

            <label>Monthly Budget (₹)</label>
            <input
              type="number"
              min="0"
              value={budget}
              onChange={e => setBudget(e.target.value)}
              required
            />

            <label>What do you prefer?</label>
            <select
              value={content}
              onChange={e => setContent(e.target.value)}
            >
              <option>Movies</option>
              <option>Series</option>
              <option>Both</option>
            </select>

            <button type="submit" className="start-btn">
              Find My OTT →
            </button>

          </form>

          {recommendations.length > 0 && (
            <div className="results">
              <h2>Your Smart Recommendations</h2>

              {recommendations.map((platform, index) => (
                <div className="result-card" key={platform.name}>
                  <h3>
                    {index === 0 ? '🏆 Best Match: ' : ''}
                    {platform.name}
                  </h3>

                  <p>Match Score: {platform.score}%</p>

<p>Monthly Price: ₹{platform.price}</p>

<p>Yearly Cost: ₹{platform.yearlyCost}</p>

<p>
  {platform.affordable
    ? '✅ Within Your Budget'
    : '⚠️ Above Your Budget'}
</p>

                  <div className="score-bar">
                    <div
                      className="score-fill"
                      style={{ width: `${platform.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {recommendations.length === 0 && budget !== '' && (
            <p className="budget-note">
              Your budget: ₹{budget} per month.
              Budget-based plan comparison will be added next.
            </p>
          )}

        </section>
      )}

      <section className="features" id="features">
        <h2>Entertainment, Made Smarter</h2>

        <div className="cards">
          <div className="card">
            <h3>🎯 Smart Matching</h3>
            <p>Discover OTT platforms based on your taste.</p>
          </div>

          <div className="card">
            <h3>💰 Budget Finder</h3>
            <p>Find subscriptions that fit your budget.</p>
          </div>

          <div className="card">
            <h3>📊 Smart Savings</h3>
            <p>Identify overlapping subscriptions.</p>
          </div>
        </div>
      </section>
      <section className="comparison" id="comparison">
        <h2>📊 Compare OTT Platforms</h2>

        <p>Choose two platforms and compare their subscriptions.</p>

        <div className="compare-selectors">

          <select
            value={compareFirst}
            onChange={e => setCompareFirst(e.target.value)}
          >
            {platforms.map(platform => (
              <option key={platform.name} value={platform.name}>
                {platform.name}
              </option>
            ))}
          </select>

          <strong>VS</strong>

          <select
            value={compareSecond}
            onChange={e => setCompareSecond(e.target.value)}
          >
            {platforms.map(platform => (
              <option key={platform.name} value={platform.name}>
                {platform.name}
              </option>
            ))}
          </select>

        </div>

        {firstPlatform.name === secondPlatform.name ? (
          <p>Please select two different platforms.</p>
        ) : (
          <>
            <div className="comparison-cards">

              {[firstPlatform, secondPlatform].map(platform => (
                <div className="compare-card" key={platform.name}>
                  <h3>{platform.name}</h3>

                  <p>Monthly Price: ₹{platform.price}</p>

                  <p>Yearly Cost: ₹{platform.price * 12}</p>

                  <p>
                    Languages: {platform.languages.join(", ")}
                  </p>

                  <p>
                    Genres: {platform.genres.join(", ")}
                  </p>

                  <p>
                    Content: {platform.type.join(", ")}
                  </p>
                </div>
              ))}

            </div>

            <h3 className="comparison-winner">
              {firstPlatform.price < secondPlatform.price
                ? `${firstPlatform.name} is more affordable!`
                : firstPlatform.price > secondPlatform.price
                ? `${secondPlatform.name} is more affordable!`
                : "Both have the same monthly price!"}
            </h3>
          </>
        )}

      </section>
      <section className="comparison">
  <h2>Compare OTT Platforms</h2>
  <p>Choose two platforms to compare their subscription plans.</p>

  <div className="compare-select">
    <div>
      <label>First Platform</label>
      <select
        value={compareFirst}
        onChange={e => setCompareFirst(e.target.value)}
      >
        {platforms.map(p => (
          <option key={p.name} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
    </div>

    <div>
      <label>Second Platform</label>
      <select
        value={compareSecond}
        onChange={e => setCompareSecond(e.target.value)}
      >
        {platforms.map(p => (
          <option key={p.name} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  </div>

  {firstPlatform && secondPlatform && (
    <div className="comparison-results">
      {[firstPlatform, secondPlatform].map(p => (
        <div className="result-card" key={p.name}>
          <h3>{p.name}</h3>
          <p>Monthly Price: ₹{p.price}</p>
          <p>Yearly Cost: ₹{p.price * 12}</p>
          <p>Languages: {p.languages.join(', ')}</p>
          <p>Genres: {p.genres.join(', ')}</p>
        </div>
      ))}
    </div>
  )}

  {compareFirst === compareSecond && (
    <p>Please select two different platforms to compare.</p>
  )}
</section>
<section className="comparison">
  <h2>My Subscriptions</h2>
  <p>Track your OTT subscriptions and control your spending.</p>

  <label>Select OTT Platform</label>

  <select
    value={selectedSubscription}
    onChange={e => setSelectedSubscription(e.target.value)}
  >
    {platforms.map(p => (
      <option key={p.name} value={p.name}>
        {p.name} - ₹{p.price}/month
      </option>
    ))}
  </select>

  <button
    className="start-btn"
    onClick={() => {
      if (!mySubscriptions.some(
        item => item.name === selectedSubscription
      )) {
        setMySubscriptions([
          ...mySubscriptions,
          {
            name: selectedPlan.name,
            price: selectedPlan.price
          }
        ]);
      }
    }}
  >
    + Add Subscription
  </button>

  <h3>Your Active Subscriptions</h3>

  {mySubscriptions.length === 0 ? (
    <p>No subscriptions added yet.</p>
  ) : (
    mySubscriptions.map(item => (
      <div className="result-card" key={item.name}>
        <h3>{item.name}</h3>
        <p>Monthly Price: ₹{item.price}</p>

        <button
          onClick={() => setMySubscriptions(
            mySubscriptions.filter(
              sub => sub.name !== item.name
            )
          )}
        >
          Remove
        </button>
      </div>
    ))
  )}

  <div className="result-card">
    <h3>💰 Spending Summary</h3>
    <p>Total Monthly Spending: ₹{monthlyTotal}</p>
    <p>Total Yearly Spending: ₹{yearlyTotal}</p>
  </div>
</section>

      <section className="platforms" id="platforms">
        <h2>Explore Streaming Platforms</h2>
        <div className="platform-list">
          <span>NETFLIX</span>
          <span>PRIME VIDEO</span>
          <span>JioHotstar</span>
          <span>ZEE5</span>
        </div>
      </section>

      <footer>
        © 2026 StreamWise | Watch More. Spend Smart.
      </footer>

    </div>
  );
}

export default App;