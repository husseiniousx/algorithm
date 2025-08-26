import { useEffect, useRef, useState } from "react";

const genArray = (n) =>
  Array.from({ length: n }, () => Math.floor(Math.random() * 95) + 5); // 5..100

export default function Sorting() {
  const [arr, setArr] = useState(() => genArray(40));
  const [algo, setAlgo] = useState("bubble");
  const [speed, setSpeed] = useState(40); // ms per step
  const [running, setRunning] = useState(false);
  const cancelRef = useRef(false);
  const [active, setActive] = useState([-1, -1]); // indices being compared

  const reset = () => {
    cancelRef.current = true;
    setRunning(false);
    setArr(genArray(40));
    setActive([-1, -1]);
  };

  useEffect(() => () => { cancelRef.current = true; }, []);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function* bubbleSort(a) {
    const arr = a.slice();
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        yield { arr, i: j, j: j + 1 };
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          yield { arr, i: j, j: j + 1, swapped: true };
        }
      }
    }
    yield { arr, i: -1, j: -1, done: true };
  }

  async function* selectionSort(a) {
    const arr = a.slice();
    for (let i = 0; i < arr.length; i++) {
      let min = i;
      for (let j = i + 1; j < arr.length; j++) {
        yield { arr, i: min, j };
        if (arr[j] < arr[min]) min = j;
      }
      if (min !== i) {
        [arr[i], arr[min]] = [arr[min], arr[i]];
        yield { arr, i, j: min, swapped: true };
      }
    }
    yield { arr, i: -1, j: -1, done: true };
  }

  async function* insertionSort(a) {
    const arr = a.slice();
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i], j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        yield { arr, i: j, j: j + 1, shifted: true };
        j--;
      }
      arr[j + 1] = key;
      yield { arr, i: j + 1, j: i, placed: true };
    }
    yield { arr, i: -1, j: -1, done: true };
  }

  const algorithms = {
    bubble: bubbleSort,
    selection: selectionSort,
    insertion: insertionSort,
  };

  const run = async () => {
    cancelRef.current = false;
    setRunning(true);
    const gen = algorithms[algo](arr);
    for await (const step of gen) {
      if (cancelRef.current) break;
      setArr(step.arr.slice());
      setActive([step.i ?? -1, step.j ?? -1]);
      await sleep(speed);
    }
    setRunning(false);
    setActive([-1, -1]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <select
          value={algo}
          onChange={(e) => setAlgo(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="bubble">Bubble Sort</option>
          <option value="selection">Selection Sort</option>
          <option value="insertion">Insertion Sort</option>
          {/* Future: merge, quick, heap */}
        </select>

        <label className="flex items-center gap-2">
          <span className="text-sm text-slate-600">Speed</span>
          <input
            type="range"
            min="5"
            max="200"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
          <span className="text-sm w-10">{speed}ms</span>
        </label>

        <button
          onClick={run}
          disabled={running}
          className="bg-slate-900 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {running ? "Running..." : "Run"}
        </button>
        <button onClick={reset} className="border px-4 py-2 rounded">
          Reset
        </button>
      </div>

      {/* Bars */}
      <div className="h-72 bg-white border rounded-xl p-3 shadow flex items-end gap-[2px] overflow-hidden">
        {arr.map((v, idx) => {
          const isA = idx === active[0];
          const isB = idx === active[1];
          const h = Math.max(6, Math.round((v / 100) * 100)); // height
          return (
            <div
              key={idx}
              title={`${v}`}
              className={`flex-1 ${isA || isB ? "bg-yellow-400" : "bg-slate-800"}`}
              style={{ height: `${h}%` }}
            />
          );
        })}
      </div>

      <p className="text-sm text-slate-600">
        Visualizing: <b>{algo}</b>. Yellow bars = current comparison/operation.
      </p>
    </div>
  );
}
