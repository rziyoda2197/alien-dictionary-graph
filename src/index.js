class Graph {
    constructor() {
        this.graph = {};
    }

    addEdge(u, v) {
        if (!this.graph[u]) this.graph[u] = [];
        this.graph[u].push(v);
    }

    topologicalSort() {
        const visited = {};
        const stack = [];

        for (const node in this.graph) {
            if (!visited[node]) this.dfs(node, visited, stack);
        }

        return stack.reverse();
    }

    dfs(node, visited, stack) {
        visited[node] = true;

        if (this.graph[node]) {
            for (const neighbor of this.graph[node]) {
                if (!visited[neighbor]) this.dfs(neighbor, visited, stack);
            }
        }

        stack.push(node);
    }
}

function alienDictionary(words) {
    const graph = new Graph();

    for (let i = 0; i < words.length - 1; i++) {
        const word1 = words[i];
        const word2 = words[i + 1];

        for (let j = 0; j < Math.min(word1.length, word2.length); j++) {
            if (word1[j] !== word2[j]) {
                graph.addEdge(word1[j], word2[j]);
                break;
            }
        }
    }

    const sorted = graph.topologicalSort();

    if (sorted.length !== new Set(words[0]).size) return "";

    const result = Array.from(sorted).join("");

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        let j = 0;

        while (j < word.length && word[j] === result[j]) j++;

        if (j === word.length) continue;

        return "";
    }

    return result;
}
