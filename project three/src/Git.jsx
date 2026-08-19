import React, { useState, useEffect } from 'react';

function Git() {
  const [userData, setUserData] = useState({
    avatar_url: '',
    name: '',
    login: '',
    bio: '',
    location: '',
    public_repos: 0,
    followers: 0,
    following: 0,
    html_url: '',
  });
  const [searchInput, setSearchInput] = useState('octocat');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGitHubUser = (usernameToSearch) => {
    if (!usernameToSearch) return;
    setLoading(true);
    setError(null);

    fetch(`https://api.github.com/users/${usernameToSearch}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('User not found');
        }
        return res.json();
      })
      .then((data) => {
        setUserData({
          avatar_url: data.avatar_url,
          name: data.name || data.login,
          login: data.login,
          bio: data.bio || 'This profile has no bio.',
          location: data.location || 'Not specified',
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          html_url: data.html_url,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchGitHubUser('octocat');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchGitHubUser(searchInput);
  };

  return (
    <div className="git-container">
      <form className="search-box" onSubmit={handleSearch}>
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search GitHub username..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {error ? (
        <div className="error-card">
          <p>⚠️ {error}. Please check the username and try again.</p>
        </div>
      ) : (
        <div className={`profile-card ${loading ? 'loading' : 'card-appear'}`}>
          {loading ? (
            <div className="skeleton-container">
              <div className="skeleton-avatar"></div>
              <div className="skeleton-text line-title"></div>
              <div className="skeleton-text line-body"></div>
              <div className="skeleton-stats-box"></div>
            </div>
          ) : (
            <>
              <div className="profile-header">
                <div className="avatar-wrapper">
                  <img
                    src={userData.avatar_url}
                    alt={userData.name}
                    className="avatar-img"
                  />
                </div>
                <div className="user-titles">
                  <h2 className="user-name">{userData.name}</h2>
                  <a
                    href={userData.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="user-handle"
                  >
                    @{userData.login}
                  </a>
                  <p className="user-location">📍 {userData.location}</p>
                </div>
              </div>

              <p className="user-bio">{userData.bio}</p>

              <div className="stats-row">
                <div className="stat-pill">
                  <span className="stat-label">Repos</span>
                  <span className="stat-value">{userData.public_repos}</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-label">Followers</span>
                  <span className="stat-value">{userData.followers}</span>
                </div>
                <div className="stat-pill">
                  <span className="stat-label">Following</span>
                  <span className="stat-value">{userData.following}</span>
                </div>
              </div>

              <a
                href={userData.html_url}
                target="_blank"
                rel="noreferrer"
                className="view-btn"
              >
                View on GitHub ↗
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default Git;