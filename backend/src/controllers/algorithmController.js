const Algorithm = require('../models/Algorithm');

// Seed data – runs once if the collection is empty
const SEED_ALGORITHMS = [
  { key: 'bubble',    name: 'Bubble Sort',          category: 'sorting', timeComplexity: 'O(n²)',      spaceComplexity: 'O(1)',     description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.' },
  { key: 'selection', name: 'Selection Sort',        category: 'sorting', timeComplexity: 'O(n²)',      spaceComplexity: 'O(1)',     description: 'Divides the input into a sorted and unsorted region, repeatedly selecting the smallest element.' },
  { key: 'insertion', name: 'Insertion Sort',        category: 'sorting', timeComplexity: 'O(n²)',      spaceComplexity: 'O(1)',     description: 'Builds the sorted array one item at a time by inserting each element into its correct position.' },
  { key: 'merge',     name: 'Merge Sort',            category: 'sorting', timeComplexity: 'O(n log n)', spaceComplexity: 'O(n)',     description: 'Divides the array in half, recursively sorts both halves, then merges them back together.' },
  { key: 'quick',     name: 'Quick Sort',            category: 'sorting', timeComplexity: 'O(n log n)', spaceComplexity: 'O(log n)', description: 'Picks a pivot element and partitions the array into elements less than and greater than the pivot.' },
  { key: 'bfs',       name: 'Breadth First Search',  category: 'graph',   timeComplexity: 'O(V + E)',   spaceComplexity: 'O(V)',     description: 'Explores a graph level by level, visiting all neighbours of a node before moving deeper.' },
  { key: 'dfs',       name: 'Depth First Search',    category: 'graph',   timeComplexity: 'O(V + E)',   spaceComplexity: 'O(V)',     description: 'Explores as far as possible along each branch before backtracking.' },
];

// @desc   Seed algorithms into the DB if empty, then return all
// @route  GET /api/algorithms
// @access Public
const getAlgorithms = async (req, res) => {
  try {
    const count = await Algorithm.countDocuments();
    if (count === 0) {
      await Algorithm.insertMany(SEED_ALGORITHMS);
    }
    const algorithms = await Algorithm.find().sort({ category: 1, name: 1 });
    res.json(algorithms);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get a single algorithm by its key
// @route  GET /api/algorithms/:key
// @access Public
const getAlgorithmByKey = async (req, res) => {
  try {
    const algo = await Algorithm.findOne({ key: req.params.key });
    if (!algo) return res.status(404).json({ message: 'Algorithm not found' });
    res.json(algo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAlgorithms, getAlgorithmByKey };
