import React, { Component } from 'react';

// Définition du type pour l'état du composant
interface CounterState {
  count: number;
}

// Définition du type pour les props (aucune prop ici)
type CounterProps = object

// Composant de classe typé avec les interfaces Props et State
class Counter extends Component<CounterProps, CounterState> {
  // Initialisation de l'état avec le typage explicite
  state: CounterState = {
    count: 0,
  };

  // Méthode de gestion du clic : incrémente le compteur
  // On utilise une fonction fléchée pour préserver le contexte (bind automatique)
  increment = (): void => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <div>
        <p>Count : {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;