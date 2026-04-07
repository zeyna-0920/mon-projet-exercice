import React from 'react';
import './App.css';          // gardez les styles si présents
import Greeting from './components/Greeting';   // import du composant Greeting
import Counter from './components/Counter';     // import du composant Counter

function App() {
  return (
    <div className="App">
      {/* Utilisation de Greeting avec une prop name */}
      <Greeting name="Jean" />

      {/* Utilisation de Counter */}
      <Counter />
    </div>
  );
}

export default App;