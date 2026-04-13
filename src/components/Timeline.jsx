import React from 'react';

const milestones = [
  {
    year: '2006',
    title: 'The Beginning',
    description: 'Twitter launches with a strictly reverse-chronological feed. You saw every tweet from everyone you followed, in the order they were posted.',
    tech: 'SQL, Simple Indexing'
  },
  {
    year: '2015',
    title: 'While You Were Away',
    description: 'The first step towards personalization. A module at the top of the timeline recap of important tweets you missed.',
    tech: 'Heuristic Scoring, Engagement Prediction'
  },
  {
    year: '2016',
    title: 'The Algorithmic Shift',
    description: 'The default timeline switches to "Top Tweets" first. The algorithm prioritizes content based on predicted relevance rather than just time.',
    tech: 'Machine Learning, Relevance Models'
  },
  {
    year: '2017',
    title: 'Deep Learning Era',
    description: 'Introduction of deep neural networks to model user interests and tweet interactions with higher accuracy.',
    tech: 'TensorFlow, Deep Neural Networks'
  },
  {
    year: '2023',
    title: 'Open Source & The Heavy Ranker',
    description: 'X open-sources its recommendation algorithm. The pipeline is revealed: Candidate Generation -> Heavy Ranker -> Heuristics/Filters.',
    tech: 'GraphJet, Real Graph, Heavy Ranker'
  }
];

const Timeline = () => {
  return (
    <section style={{
      padding: '6rem 2rem',
      background: 'var(--bg-secondary)',
      position: 'relative'
    }}>
      <h2 style={{
        textAlign: 'center',
        fontSize: '2.5rem',
        marginBottom: '4rem',
        background: 'var(--accent-gradient)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Evolution of the Feed
      </h2>

      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative'
      }}>
        {/* Vertical Line */}
        <div style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '2px',
          height: '100%',
          background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-purple))',
          opacity: 0.3
        }} />

        {milestones.map((item, index) => (
          <div key={index} style={{
            display: 'flex',
            justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
            marginBottom: '4rem',
            position: 'relative'
          }}>
            {/* Dot on the line */}
            <div style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              transform: 'translate(-50%, 0)',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: 'var(--bg-primary)',
              border: '2px solid var(--accent-blue)',
              zIndex: 2
            }} />

            {/* Card */}
            <div style={{
              width: '45%',
              padding: '2rem',
              background: 'var(--bg-glass)',
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              textAlign: index % 2 === 0 ? 'right' : 'left',
              position: 'relative'
            }}>
              <span style={{
                display: 'inline-block',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                color: 'var(--accent-blue)',
                marginBottom: '0.5rem'
              }}>
                {item.year}
              </span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1rem' }}>
                {item.description}
              </p>
              <div style={{
                fontSize: '0.85rem',
                color: 'var(--text-accent)',
                background: 'rgba(29, 155, 240, 0.1)',
                padding: '4px 12px',
                borderRadius: '12px',
                display: 'inline-block'
              }}>
                {item.tech}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
