# X's "For You" Timeline SNA Study

This project is an interactive, React-based visualization of how social media recommendation algorithms (specifically inspired by X/Twitter's open-source pipeline) compute timelines, rank posts, and handle content safety.

## Overview

The application demonstrates two core concepts:
1. **The Heavy Ranker (Heuristic Scoring):** How basic parameters like recency, likes, retweets, replies, and follow status influence the visibility of content on a feed.
2. **Graph-Based Trust Scoring (SNA):** Using Social Network Analysis to propagate trust from "Seed nodes" (trusted institutions) to other users to algorithmically downrank bad actors or dangerous content without relying solely on simple keyword filters.

## Components

- `Hero`: Introductory section with an interactive canvas-based particle network representing the algorithm.
- `Timeline`: A recreated mock "For You" timeline interface.
- `AlgoPlayground`: An interactive tool where users can dynamically adjust the weights of likes, retweets, replies, recency, and follow status to see real-time changes in feed ranking. 
- `SafetyProposal`: A simulation of a Trust Score algorithm that runs over a mock network graph. Features an interactive force-directed graph to visualize trust flow and a "Kid-Safe Mode" toggle that filters out low-trust content.

## Technologies Used

- **React 19**
- **Vite**
- **CSS3 / Glassmorphism UI**
- Custom Force-Directed Graph Logic (no external charting libraries)

## Getting Started

To run the project locally:

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
