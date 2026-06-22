export const COMPLEXITY_MAP = {
  bubble:    { time: 'O(n²)',      space: 'O(1)' },
  selection: { time: 'O(n²)',      space: 'O(1)' },
  insertion: { time: 'O(n²)',      space: 'O(1)' },
  merge:     { time: 'O(n log n)', space: 'O(n)' },
  quick:     { time: 'O(n log n)', space: 'O(log n)' },
  bfs:       { time: 'O(V + E)',   space: 'O(V)' },
  dfs:       { time: 'O(V + E)',   space: 'O(V)' },
};

export const TITLE_MAP = {
  bubble:    { label: 'Bubble',         suffix: 'Sort' },
  selection: { label: 'Selection',      suffix: 'Sort' },
  insertion: { label: 'Insertion',      suffix: 'Sort' },
  merge:     { label: 'Merge',          suffix: 'Sort' },
  quick:     { label: 'Quick',          suffix: 'Sort' },
  bfs:       { label: 'Breadth First',  suffix: 'Search' },
  dfs:       { label: 'Depth First',    suffix: 'Search' },
};

export const GRAPH_ALGOS = ['bfs', 'dfs'];

export const SORT_LEGEND = [
  { color: 'var(--bar-default)', label: 'Unsorted' },
  { color: 'var(--bar-compare)', label: 'Comparing' },
  { color: 'var(--bar-swap)',    label: 'Swapping' },
  { color: 'var(--bar-sorted)', label: 'Sorted' },
  { color: '#b44fff',            label: 'Pivot' },
];

export const GRAPH_LEGEND = [
  { color: 'var(--accent3)',      label: 'Start' },
  { color: 'var(--node-visited)', label: 'Visited' },
  { color: 'var(--node-current)', label: 'Current' },
  { color: 'var(--node-default)', label: 'Unvisited' },
];
