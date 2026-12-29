
function dijkstra(graph, start) {
  if (!graph || typeof graph !== "object" || !(start in graph)) {
    throw new Error("Start vertex must exist in the graph");
  }

  const distances = {};
  const visited = new Set();

  for (const vertex of Object.keys(graph)) {
    distances[vertex] = Infinity;
  }
  distances[start] = 0;

  while (visited.size < Object.keys(graph).length) {
  
    let current = null;
    for (const vertex of Object.keys(graph)) {
      if (visited.has(vertex)) continue;
      if (current === null || distances[vertex] < distances[current]) {
        current = vertex;
      }
    }

    if (current === null || distances[current] === Infinity) break;
    visited.add(current);

    const neighbors = graph[current] || {};
    for (const [neighbor, weight] of Object.entries(neighbors)) {
      if (weight < 0) {
        throw new Error("Dijkstra's algorithm requires non-negative edge weights");
      }
      if (visited.has(neighbor)) continue;

      const candidateDist = distances[current] + weight;
      if (candidateDist < distances[neighbor]) {
        distances[neighbor] = candidateDist;
      }
    }
  }

  return distances;
}


if (require.main === module) {
  const graph = {
    A: { B: 4, C: 2 },
    B: { A: 4, C: 5, D: 10 },
    C: { A: 2, B: 5, D: 3 },
    D: { B: 10, C: 3 },
  };

  console.log(dijkstra(graph, "A"));
}

module.exports = dijkstra;
