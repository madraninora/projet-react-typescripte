// Étape 1 : Importer React avec Types
import React from 'react';

// Étape 2 : Définir l'interface pour props du composant fonctionnel
interface GreetingProps {
  name: string; // La prop 'name' est une chaîne de caractères
}

// Étape 3 : Convertir en composant fonctionnel typé
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // Utiliser la syntaxe JSX correctamente typée
  return <div>Bonjour, {name}!</div>;
};

export default Greeting;
