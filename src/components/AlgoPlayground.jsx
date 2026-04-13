import React, { useState } from 'react';

const initialTweets = [
  { id: 1, author: '@tech_guru', content: 'Just dropped a new open source library! 🚀 #coding', likes: 1200, retweets: 450, replies: 80, recency: 2, isFollowed: true },
  { id: 2, author: '@news_daily', content: 'Breaking: Major tech acquisition announced today.', likes: 5000, retweets: 2000, replies: 500, recency: 12, isFollowed: false },
  { id: 3, author: '@random_user', content: 'My cat is so cute 🐱', likes: 50, retweets: 5, replies: 2, recency: 1, isFollowed: true },
  { id: 4, author: '@viral_memes', content: 'When the code compiles on the first try... 😂', likes: 15000, retweets: 8000, replies: 1200, recency: 24, isFollowed: false },
  { id: 5, author: '@friend_alice', content: 'Anyone want to grab coffee?', likes: 10, retweets: 0, replies: 5, recency: 0.5, isFollowed: true },
];

const AlgoPlayground = () => {
  const [weights, setWeights] = useState({
    likes: 0.5,
    retweets: 1.0,
    replies: 2.0,
    recency: 100,
    followed: 500
  });

  const rankedTweets = [...initialTweets].map(tweet => {
    const score =
      (tweet.likes * weights.likes) +
      (tweet.retweets * weights.retweets) +
      (tweet.replies * weights.replies) +
      ((1 / Math.max(tweet.recency, 0.1)) * weights.recency) +
      (tweet.isFollowed ? weights.followed : 0);
    return { ...tweet, score };
  }).sort((a, b) => b.score - a.score);

  const handleWeightChange = (key, value) => {
    setWeights(prev => ({ ...prev, [key]: parseFloat(value) }));
  };

  return (
    <section style={{ padding: '6rem 2rem', background: 'var(--bg-primary)' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem' }}>
        Crack the Code: <span style={{ color: 'var(--accent-blue)' }}>The Heavy Ranker</span>
      </h2>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
        Adjust the weights to see how the algorithm re-ranks the feed in real-time.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', maxWidth: '1200px', margin: '0 auto' }}>

        {/* Controls */}
        <div style={{ flex: '1 1 300px', background: 'var(--bg-secondary)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Parameter Weights</h3>

          {Object.entries(weights).map(([key, val]) => (
            <div key={key} style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ textTransform: 'capitalize', color: 'var(--text-primary)' }}>{key}</label>
                <span style={{ color: 'var(--accent-blue)', fontFamily: 'monospace' }}>{val}</span>
              </div>
              <input
                type="range"
                min="0"
                max={key === 'recency' || key === 'followed' ? "1000" : "10"}
                step={key === 'recency' || key === 'followed' ? "10" : "0.1"}
                value={val}
                onChange={(e) => handleWeightChange(key, e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-blue)' }}
              />
            </div>
          ))}
        </div>

        {/* Feed Simulator */}
        <div style={{ flex: '2 1 500px' }}>
          <h3 style={{ marginBottom: '2rem' }}>Ranked Feed</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {rankedTweets.map((tweet, index) => (
              <div key={tweet.id} style={{
                padding: '1.5rem',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                transition: 'all 0.3s ease',
                transform: `translateY(${index * 0}px)` // Placeholder for animation
              }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 'bold' }}>{tweet.author}</span>
                    {tweet.isFollowed && <span style={{ fontSize: '0.8rem', background: 'var(--accent-purple)', padding: '2px 6px', borderRadius: '4px' }}>Followed</span>}
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>• {tweet.recency}h ago</span>
                  </div>
                  <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>{tweet.content}</p>
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <span>❤️ {tweet.likes}</span>
                    <span>🔁 {tweet.retweets}</span>
                    <span>💬 {tweet.replies}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Score</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>{Math.round(tweet.score)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlgoPlayground;
