export class TrustGraph {
  constructor() {
    this.nodes = new Map(); // id -> { id, type, trustScore, isSeed, ... }
    this.edges = new Map(); // id -> Set(targetIds)
    this.reverseEdges = new Map(); // id -> Set(sourceIds)
  }

  addNode(node) {
    if (!this.nodes.has(node.id)) {
      this.nodes.set(node.id, {
        ...node,
        trustScore: node.isSeed ? 100 : (node.trustScore || 10), // Default low trust for non-seeds
        initialTrust: node.isSeed ? 100 : (node.trustScore || 10)
      });
      this.edges.set(node.id, new Set());
      this.reverseEdges.set(node.id, new Set());
    }
  }

  addEdge(fromId, toId) {
    if (this.nodes.has(fromId) && this.nodes.has(toId)) {
      this.edges.get(fromId).add(toId);
      this.reverseEdges.get(toId).add(fromId);
    }
  }

  // Simplified TrustRank / EigenTrust algorithm
  calculateTrustScores(iterations = 10, dampingFactor = 0.85) {
    for (let i = 0; i < iterations; i++) {
      const newScores = new Map();

      this.nodes.forEach((node, id) => {
        // Seed nodes maintain high trust (Source of Truth)
        if (node.isSeed) {
          newScores.set(id, 100);
          return;
        }

        const incoming = this.reverseEdges.get(id);
        if (incoming.size === 0) {
          // If no endorsements, decay slightly or stay at baseline
          newScores.set(id, Math.max(0, node.trustScore * 0.9));
          return;
        }

        let incomingTrustSum = 0;
        incoming.forEach(sourceId => {
          const sourceNode = this.nodes.get(sourceId);
          const sourceOutDegree = this.edges.get(sourceId).size;
          // Trust flows from source, divided by how many people they trust
          incomingTrustSum += (sourceNode.trustScore / sourceOutDegree);
        });

        // PageRank-style update
        // Score = (1-d) * Base + d * IncomingTrust
        const baseTrust = 10; // Minimum baseline
        const calculatedScore = (1 - dampingFactor) * baseTrust + dampingFactor * incomingTrustSum;

        // Cap at 100
        newScores.set(id, Math.min(100, calculatedScore));
      });

      // Update all scores for next iteration
      newScores.forEach((score, id) => {
        this.nodes.get(id).trustScore = score;
      });
    }

    return this.getNodes();
  }

  getNodes() {
    return Array.from(this.nodes.values()).sort((a, b) => b.trustScore - a.trustScore);
  }

  reset() {
    this.nodes.forEach(node => {
      node.trustScore = node.initialTrust;
    });
  }
}
