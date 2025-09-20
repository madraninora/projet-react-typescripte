import React from 'react';

// Étape 4 : Définir l'interface pour l’état du composant de classe
interface CounterState {
  count: number; // La propriété 'count' est de type number
}

// Si le composant n'a pas de props, on peut faire une interface vide ou omettre le type pour props
// mais ici, on n'a pas de props, donc on laisse sans interface props

// Étape 5 : Typage du composant de classe
// En utilisant React.Component avec les types Props (vide ici) et State
class Counter extends React.Component<{}, CounterState> {
  // Initialiser l'état
  state: CounterState = {
    count: 0
  };

  // Méthode pour incrémenter le compteur
  increment = () => {
    // Correction : utiliser cette.setState avec la syntaxe correcte
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  // Méthode render
  render() {
    return (
      <div>
        {/* Affichage du compteur avec la bonne prop 'count' */}
        <p>Compte : {this.state.count}</p>
        {/* Bouton avec gestionnaire d'événement */}
        <button onClick={this.increment}>Incrément</button>
      </div>
    );
  }
}

// Export du composant
export default Counter;
