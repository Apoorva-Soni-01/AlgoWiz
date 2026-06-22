// Each step shape: { type, indices?, sortedIdx?, pivotIdx?, array, msg }

export function generateSortSteps(arr, algo) {
  const steps = [];
  const a = [...arr];

  if (algo === 'bubble')    bubbleSort(a, steps);
  else if (algo === 'selection') selectionSort(a, steps);
  else if (algo === 'insertion') insertionSort(a, steps);
  else if (algo === 'merge')     mergeSort(a, steps, 0, a.length - 1);
  else if (algo === 'quick')     quickSort(a, steps, 0, a.length - 1);

  return steps;
}

function bubbleSort(arr, steps) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1], array: [...arr], msg: `Comparing a[${j}]=${arr[j]} and a[${j + 1}]=${arr[j + 1]}` });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ type: 'swap', indices: [j, j + 1], array: [...arr], msg: `Swapping a[${j}] and a[${j + 1}]` });
      }
    }
    steps.push({ type: 'sorted', sortedIdx: n - i - 1, array: [...arr], msg: `Element at index ${n - i - 1} is sorted` });
  }
  steps.push({ type: 'sorted', sortedIdx: 0, array: [...arr], msg: 'Array fully sorted!' });
}

function selectionSort(arr, steps) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j], array: [...arr], msg: `Comparing min a[${minIdx}]=${arr[minIdx]} with a[${j}]=${arr[j]}` });
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({ type: 'swap', indices: [i, minIdx], array: [...arr], msg: `Swapping a[${i}] and a[${minIdx}]` });
    }
    steps.push({ type: 'sorted', sortedIdx: i, array: [...arr], msg: `Index ${i} is sorted` });
  }
  steps.push({ type: 'sorted', sortedIdx: arr.length - 1, array: [...arr], msg: 'Array fully sorted!' });
}

function insertionSort(arr, steps) {
  const n = arr.length;
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0 && arr[j - 1] > arr[j]) {
      steps.push({ type: 'compare', indices: [j - 1, j], array: [...arr], msg: `Comparing a[${j - 1}]=${arr[j - 1]} with a[${j}]=${arr[j]}` });
      [arr[j - 1], arr[j]] = [arr[j], arr[j - 1]];
      steps.push({ type: 'swap', indices: [j - 1, j], array: [...arr], msg: `Inserting: swapping a[${j - 1}] and a[${j}]` });
      j--;
    }
  }
  for (let i = 0; i < arr.length; i++)
    steps.push({ type: 'sorted', sortedIdx: i, array: [...arr], msg: 'Array sorted!' });
}

function mergeSort(arr, steps, l, r) {
  if (l >= r) return;
  const m = Math.floor((l + r) / 2);
  mergeSort(arr, steps, l, m);
  mergeSort(arr, steps, m + 1, r);
  merge(arr, steps, l, m, r);
}

function merge(arr, steps, l, m, r) {
  const left = arr.slice(l, m + 1);
  const right = arr.slice(m + 1, r + 1);
  let i = 0, j = 0, k = l;
  while (i < left.length && j < right.length) {
    steps.push({ type: 'compare', indices: [l + i, m + 1 + j], array: [...arr], msg: `Merging: comparing ${left[i]} and ${right[j]}` });
    if (left[i] <= right[j]) arr[k++] = left[i++];
    else arr[k++] = right[j++];
    steps.push({ type: 'set', array: [...arr], msg: `Placed element at index ${k - 1}` });
  }
  while (i < left.length) { arr[k++] = left[i++]; steps.push({ type: 'set', array: [...arr], msg: 'Copying remaining left element' }); }
  while (j < right.length) { arr[k++] = right[j++]; steps.push({ type: 'set', array: [...arr], msg: 'Copying remaining right element' }); }
  for (let x = l; x <= r; x++)
    steps.push({ type: 'sorted', sortedIdx: x, array: [...arr], msg: `Merged segment [${l}..${r}]` });
}

function quickSort(arr, steps, low, high) {
  if (low < high) {
    const pi = partition(arr, steps, low, high);
    quickSort(arr, steps, low, pi - 1);
    quickSort(arr, steps, pi + 1, high);
  } else if (low === high) {
    steps.push({ type: 'sorted', sortedIdx: low, array: [...arr], msg: `Element at ${low} in place` });
  }
}

function partition(arr, steps, low, high) {
  const pivot = arr[high];
  steps.push({ type: 'pivot', pivotIdx: high, array: [...arr], msg: `Pivot selected: ${pivot} at index ${high}` });
  let i = low - 1;
  for (let j = low; j < high; j++) {
    steps.push({ type: 'compare', indices: [j, high], array: [...arr], msg: `Comparing a[${j}]=${arr[j]} with pivot=${pivot}` });
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      steps.push({ type: 'swap', indices: [i, j], array: [...arr], msg: `Swapping a[${i}] and a[${j}]` });
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  steps.push({ type: 'swap', indices: [i + 1, high], array: [...arr], msg: `Placing pivot at index ${i + 1}` });
  steps.push({ type: 'sorted', sortedIdx: i + 1, array: [...arr], msg: `Pivot ${pivot} placed at index ${i + 1}` });
  return i + 1;
}
