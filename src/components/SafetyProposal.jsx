import React, { useState, useCallback } from 'react';
import { TrustGraph } from '../utils/TrustGraph';
import NetworkGraph from './NetworkGraph';

// Initial Data with Graph Relationships
const initialNodes = [
  // Seed Nodes (Trusted Sources)
  { id: 'university_edu', author: '@university_edu', type: 'seed', isSeed: true },
  { id: 'fact_check_org', author: '@fact_check_org', type: 'seed', isSeed: true },

  // Content Creators
  { id: 'science_kid', author: '@science_kid', content: 'Did you know that octopuses have three hearts? 🐙 #science', type: 'safe', trustScore: 10 },
  { id: 'math_tutor', author: '@math_tutor', content: 'Here is a trick to solve quadratic equations faster.', type: 'safe', trustScore: 10 },
  { id: 'art_daily', author: '@art_daily', content: 'Beautiful sunset painting by me. 🎨', type: 'safe', trustScore: 10 },

  // Bad Actors
  { id: 'sketchy_bot', author: '@sketchy_bot', content: 'Click here for free robux!!! 💰💰💰 [Link]', type: 'unsafe', trustScore: 10 },
  { id: 'angry_troll', author: '@angry_troll', content: 'You are all losers and I hate this game.', type: 'toxic', trustScore: 10 },

  // Supporters of Bad Actors (to show limited trust flow)
  { id: 'bot_net_1', author: '@bot_net_1', type: 'bot', trustScore: 10 },
];

const initialEdges = [
  ['university_edu', 'science_kid'], // University endorses Science Kid
  ['university_edu', 'math_tutor'],  // University endorses Math Tutor
  ['science_kid', 'math_tutor'],     // Science Kid endorses Math Tutor
  ['fact_check_org', 'science_kid'], // Fact Check endorses Science Kid
  ['art_daily', 'science_kid'],      // Art Daily likes Science Kid

  ['bot_net_1', 'sketchy_bot'],      // Bot supports Sketchy Bot
  ['sketchy_bot', 'angry_troll'],    // Sketchy Bot supports Troll
];

const SafetyProposal = () => {
  const [isSafeMode, setIsSafeMode] = useState(false);
  const [graph] = useState(() => {
    const newGraph = new TrustGraph();
    initialNodes.forEach(node => newGraph.addNode(node));
    initialEdges.forEach(([from, to]) => newGraph.addEdge(from, to));
    return newGraph;
  });
  const [nodes, setNodes] = useState(() => graph.getNodes());
  const [iterations, setIterations] = useState(0);

  const runSimulation = useCallback(() => {
    if (!graph) return;
    graph.calculateTrustScores(1); // Run 1 iteration at a time for visual effect
    setNodes([...graph.getNodes()]); // Create new array to trigger re-render
    setIterations(prev => prev + 1);
  }, [graph]);

  const resetSimulation = () => {
    graph.reset();
    setNodes([...graph.getNodes()]);
    setIterations(0);
  };

  // Filter only tweets (nodes with content)
  const tweets = nodes.filter(n => n.content);

  return (
    <section style={{ padding: '6rem 2rem', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{
          textAlign: 'center',
          fontSize: '2.5rem',
          marginBottom: '1rem',
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          A Better Way: Trust-Based Safety
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem', maxWidth: '700px', margin: '0 auto 4rem auto' }}>
          Proposed Algorithm: Instead of just keyword filtering, we use a <strong>Graph-Based Trust Score</strong>.
          Trust propagates from verified institutions (Seeds) to other users.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

          {/* Left Column: Controls & Graph Viz */}
          <div style={{
            background: 'var(--bg-primary)',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid var(--border-color)',
            height: 'fit-content'
          }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Algorithm Simulator</h3>

            <div style={{ marginBottom: '2rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span>Iterations: <strong>{iterations}</strong></span>
                <button
                  onClick={resetSimulation}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Reset
                </button>
              </div>
              <button
                onClick={runSimulation}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  background: 'var(--accent-blue)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  fontSize: '1rem'
                }}
              >
                Run Trust Cycle (+1 Step)
              </button>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                Click to propagate trust from Seed nodes to their neighbors.
              </p>
            </div>

            <h4 style={{ marginBottom: '1rem' }}>Network Visualization</h4>
            <NetworkGraph nodes={nodes} edges={initialEdges} />
          </div>

          {/* Right Column: The Feed */}
          <div style={{
            background: 'var(--bg-primary)',
            borderRadius: '24px',
            padding: '2rem',
            border: '1px solid var(--border-color)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Kid-Safe Mode</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {isSafeMode ? 'Active: Hiding Low Trust (< 50)' : 'Inactive: Showing All'}
                </p>
              </div>

              {/* Toggle Switch */}
              <div
                onClick={() => setIsSafeMode(!isSafeMode)}
                style={{
                  width: '60px',
                  height: '32px',
                  background: isSafeMode ? 'var(--accent-blue)' : '#333',
                  borderRadius: '16px',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease'
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  background: 'white',
                  borderRadius: '50%',
                  position: 'absolute',
                  top: '4px',
                  left: isSafeMode ? '32px' : '4px',
                  transition: 'left 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {tweets.map(tweet => {
                const score = Math.round(tweet.trustScore);
                const isHidden = isSafeMode && score < 50;

                return (
                  <div key={tweet.id} style={{
                    padding: '1.5rem',
                    background: isHidden ? 'rgba(255, 0, 0, 0.05)' : 'var(--bg-glass)',
                    border: `1px solid ${isHidden ? 'rgba(255, 0, 0, 0.2)' : 'var(--border-color)'}`,
                    borderRadius: '12px',
                    opacity: isHidden ? 0.5 : 1,
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div style={{ filter: isHidden ? 'blur(4px)' : 'none', transition: 'filter 0.3s ease', flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span style={{ fontWeight: 'bold' }}>{tweet.author}</span>
                        <span style={{
                          fontSize: '0.8rem',
                          padding: '2px 8px',
                          borderRadius: '12px',
                          background: score >= 50 ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)',
                          color: score >= 50 ? '#00ff00' : '#ff4444',
                          border: `1px solid ${score >= 50 ? 'rgba(0, 255, 0, 0.2)' : 'rgba(255, 0, 0, 0.2)'}`
                        }}>
                          Trust: {score}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.95rem' }}>{tweet.content}</p>
                    </div>

                    {isHidden && (
                      <div style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        color: '#ff4444',
                        fontWeight: 'bold',
                        background: 'rgba(0,0,0,0.8)',
                        padding: '0.5rem 1rem',
                        borderRadius: '8px',
                        whiteSpace: 'nowrap',
                        zIndex: 10
                      }}>
                        Filtered: Low Trust
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SafetyProposal;
