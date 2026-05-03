import { useState, useEffect } from "react";
import "./App.css";

const BASE_URL = "https://api.freeapi.app/api/v1";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [youtubeVideos, setYoutubeVideos] = useState([]);
  const [randomProducts, setRandomProducts] = useState([]);
  const [quotesList, setQuotesList] = useState([]);
  const [randomJoke, setRandomJoke] = useState(null);
  const [randomCat, setRandomCat] = useState(null);
  const [mealsList, setMealsList] = useState([]);
  const [randomUser, setRandomUser] = useState(null);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchYoutubeVideos = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/youtube/videos?page=1&limit=10&query=javascript&sortBy=latest`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data?.data) {
          setYoutubeVideos(data.data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchYoutubeVideos();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchRandomProducts = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/randomproducts?page=1&limit=10&inc=category%2Cprice%2Cthumbnail%2Cimages%2Ctitle%2Cid&query=mens-watches`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data?.data) {
          setRandomProducts(data.data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchRandomProducts();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchQuotes = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/quotes?page=1&limit=10`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data?.data) {
          setQuotesList(data.data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchQuotes();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchRandomJoke = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/randomjokes/joke/random`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data) {
          setRandomJoke(data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchRandomJoke();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchRandomCat = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/cats/cat/random`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data) {
          setRandomCat(data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchRandomCat();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchMeals = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/meals?page=1&limit=10&query=rice`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data?.data) {
          setMealsList(data.data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchMeals();

  }, [isLoggedIn]);

  useEffect(() => {

    if (!isLoggedIn) return;
    const fetchRandomUser = async () => {

      try {

        const response = await fetch(`${BASE_URL}/public/randomusers/user/random`,
          { method: "GET", headers: { accept: "application/json" } }

        );

        const data = await response.json();

        if (data?.data) {
          setRandomUser(data.data);
        }
      }
      catch (error) {
        console.error(error);
      }

    };

    fetchRandomUser();

  }, [isLoggedIn]);

  const handleLogin = async (e) => {

    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {

      const response = await fetch(

        `${BASE_URL}/users/login`,
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "content-type": "application/json",
          },
          body: JSON.stringify({ username, password }),
        }

      );

      const data = await response.json();

      if (data.success) {
        setUser(data.data.user);
        setIsLoggedIn(true);
        setUsername("");
        setPassword("");
      } else {
        setAuthError(data.message || "Login failed");
      }
    }
    catch (error) {
      setAuthError("Something went wrong");
      console.error(error);
    }

    setAuthLoading(false);

  };

  const handleSignup = async (e) => {

    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);

    try {

      const response = await fetch(

        `${BASE_URL}/users/register`,
        {
          method: "POST",
          headers: {
            accept: "application/json",
            "content-type": "application/json",
          },
          body: JSON.stringify({ email, password, role: "ADMIN", username }),
        }

      );

      const data = await response.json();

      if (data.success) {
        alert("Account created! Please login now.");
        setShowSignup(false);
        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        setAuthError(data.message || "Signup failed");
      }
    }
    catch (error) {
      setAuthError("Something went wrong");
      console.error(error);
    }

    setAuthLoading(false);

  };

  const handleLogout = () => {

    setIsLoggedIn(false);
    setUser(null);

  };

  if (!isLoggedIn) {

    return (

      <div className="auth-page">
        <div className="auth-window">
          <div className="window-toolbar">
            <span className="window-dot red"></span>
            <span className="window-dot yellow"></span>
            <span className="window-dot green"></span>
          </div>

          <div className="auth-card">
            <h1>
              {showSignup ? "Create Account" : "Welcome Back"}
            </h1>
            <p className="auth-subtitle">
              {showSignup ? "Sign up to get started" : "Login to explore APIs"}
            </p>

            {authError && (

              <p className="error-msg">
                {authError}
              </p>

            )}

            <form onSubmit={showSignup ? handleSignup : handleLogin}>

              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />

              {showSignup && (

                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              )}

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button type="submit" disabled={authLoading}>
                {authLoading ? "Please wait..." : showSignup ? "Sign Up" : "Login"}
              </button>

            </form>

            <p className="toggle-text">
              {showSignup ? "Already have an account? " : "Don't have an account? "}
              <span onClick={() => { setShowSignup(!showSignup); setAuthError(""); }}>
                {showSignup ? "Login" : "Sign Up"}
              </span>
            </p>

          </div>
        </div>
      </div>

    );

  }

  return (

    <div className="app">

      <nav className="navbar">
        <h2>
          FreeAPI Explorer
        </h2>
        <div className="nav-right">
          <span>
            Hey, {user?.username}
          </span>
          <button onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container">

        <section className="section">
          <h2 className="section-title">
            YouTube Videos
          </h2>

          {youtubeVideos && youtubeVideos.length > 0 ? (
            <div className="video-grid">
              {youtubeVideos.map((video) => (

                <div className="video-card" key={video.items.id}>
                  <img src={video.items.snippet.thumbnails.high.url} alt="thumbnail" />
                  <div className="video-info">
                    <h4>{video.items.snippet.title}</h4>
                    <p>{video.items.snippet.channelTitle}</p>
                  </div>
                </div>

              ))}
            </div>) :
            (<p className="loading">
              Loading videos...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Random Products
          </h2>

          {randomProducts && randomProducts.length > 0 ? (
            <div className="product-grid">
              {randomProducts.map((product) => (

                <div className="product-card" key={product.id}>
                  <img src={product.thumbnail} alt="product" />
                  <div className="product-info">
                    <h4>{product.title}</h4>
                    <p className="product-price">${product.price}</p>
                    <p className="product-category">{product.category}</p>
                  </div>
                </div>

              ))}
            </div>) :
            (<p className="loading">
              Loading products...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Quotes
          </h2>

          {quotesList && quotesList.length > 0 ? (
            <div className="quotes-list">
              {quotesList.map((quote) => (

                <div className="quote-card" key={quote.id}>
                  <p>"{quote.content}"</p>
                  <p className="quote-author">- {quote.author}</p>
                </div>

              ))}
            </div>) :
            (<p className="loading">
              Loading quotes...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Random Joke
          </h2>

          {randomJoke ? (
            <div className="joke-highlight">
              <p>"{randomJoke.content}"</p>
            </div>) :
            (<p className="loading">
              Loading joke...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Random Cat
          </h2>

          {randomCat ? (
            <div className="featured-card">
              <img src={randomCat.image} alt="cat" />
              <div className="featured-info">
                <h3>{randomCat.name}</h3>
                <p>Origin: {randomCat.origin}</p>
                <p>Temperament: {randomCat.temperament}</p>
                <p>Life Span: {randomCat.life_span}</p>
              </div>
            </div>) :
            (<p className="loading">
              Loading cat...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Meals
          </h2>

          {mealsList && mealsList.length > 0 ? (
            <div className="meal-grid">
              {mealsList.map((meal) => (

                <div className="meal-card" key={meal.idMeal}>
                  <img src={meal.strMealThumb} alt="meal" />
                  <div className="meal-info">
                    <h4>{meal.strMeal}</h4>
                    <p>{meal.strArea} - {meal.strCategory}</p>
                  </div>
                </div>

              ))}
            </div>) :
            (<p className="loading">
              Loading meals...
            </p>
            )}
        </section>

        <section className="section">
          <h2 className="section-title">
            Random User
          </h2>

          {randomUser ? (
            <div className="featured-card">
              <img src={randomUser.picture?.large} alt="user" />
              <div className="featured-info">
                <h3>{randomUser.name?.first} {randomUser.name?.last}</h3>
                <p>Email: {randomUser.email}</p>
                <p>Location: {randomUser.location?.city}, {randomUser.location?.country}</p>
                <p>Phone: {randomUser.phone}</p>
              </div>
            </div>) :
            (<p className="loading">
              Loading...
            </p>
            )}
        </section>

      </div>

    </div>

  );

}

export default App;
