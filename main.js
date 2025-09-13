// Tableau de citations
const citations = [
  { texte: "Le voyage enseigne la patience", auteur: "Inconnu" },
  { texte: "Le succès est la somme de petits efforts", auteur: "Robert Collier" },
  { texte: "L'imagination est plus importante que la connaissance", auteur: "Albert Einstein" },
  { texte: " Un vieillard qui meurt, c’est une bibliothèque qui brûle.", auteur: "Amadou Hampâté Bâ" },
  { texte: "L’esclave qui n’est pas capable d’assumer sa révolte ne mérite pas qu’on s’apitoie sur son sort.", auteur: "THOMAS SANKHARA" },
  { texte: " Tant que les lions n’auront pas leurs propres historiens, les histoires de chasse glorifieront toujours le chasseur.", auteur: "beninois" },
  { texte: " Le fou marche nu, mais il ne marche pas sans raison.", auteur: "proverbe wolof" },
  
  // Ajoutez d'autres citations ici...
];



// Fonction pour générer une citation aléatoire
function genererCitation() {
  const indexAleatoire = Math.floor(Math.random() * citations.length);
  const citation = citations[indexAleatoire];
  document.getElementById("citation-texte").innerText = citation.texte;
  document.getElementById("citation-auteur").innerText = citation.auteur;
}
function genererCitation() {
  const indexAleatoire = Math.floor(Math.random() * citations.length);
  const citation = citations[indexAleatoire];
  document.getElementById("citation-texte").innerText = citation.texte;
  document.getElementById("citation-auteur").innerText = citation.auteur;
}

// Événement pour générer une nouvelle citation au clic
document.getElementById("bouton-citation").addEventListener("click", genererCitation);

// Générer une citation aléatoire au chargement de la page
genererCitation();

