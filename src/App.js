import React, { useState } from 'react';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch(currentView) {
      case 'sorting':
        return <SortingSimulator />;
      case 'graph':
        return <GraphSimulator />;
      case 'queue':
        return <QueueSimulator />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>IT Decision Simulator</h1>
        <nav>
          <button onClick={() => setCurrentView('home')}>Home</button>
          <button onClick={() => setCurrentView('sorting')}>Sorting Decisions</button>
          <button onClick={() => setCurrentView('graph')}>Decision Trees</button>
          <button onClick={() => setCurrentView('queue')}>Task Queues</button>
        </nav>
      </header>
      <main>
        {renderView()}
      </main>
    </div>
  );
}

function Home() {
  return (
    <div>
      <h2>Welcome to IT Decision Simulator</h2>
      <p>Explore Data Structures and Algorithms in IT decision making.</p>
      <p>Select a simulation from the menu above.</p>
    </div>
  );
}

function SortingSimulator() {
  const [array, setArray] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [sorted, setSorted] = useState(false);

  const bubbleSort = (arr) => {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }
    return arr;
  };

  const handleSort = () => {
    const newArray = [...array];
    bubbleSort(newArray);
    setArray(newArray);
    setSorted(true);
  };

  return (
    <div>
      <h2>Sorting Algorithms for Prioritizing IT Tasks</h2>
      <p>Array: {array.join(', ')}</p>
      <button onClick={handleSort} disabled={sorted}>Sort Tasks</button>
      {sorted && <p>Tasks prioritized!</p>}
    </div>
  );
}

function GraphSimulator() {
  return (
    <div>
      <h2>Decision Trees</h2>
      <p>Visualize decision trees for IT choices.</p>
      {/* Placeholder for graph visualization */}
    </div>
  );
}

function QueueSimulator() {
  const [queue, setQueue] = useState([]);
  const [input, setInput] = useState('');

  const enqueue = () => {
    if (input) {
      setQueue([...queue, input]);
      setInput('');
    }
  };

  const dequeue = () => {
    if (queue.length > 0) {
      setQueue(queue.slice(1));
    }
  };

  return (
    <div>
      <h2>Task Queue Management</h2>
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="New task" />
      <button onClick={enqueue}>Add Task</button>
      <button onClick={dequeue}>Process Task</button>
      <p>Queue: {queue.join(', ')}</p>
    </div>
  );
}

export default App;