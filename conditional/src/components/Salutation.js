// Activités 1 et 2 : message selon l'heure système + style inline

function Salutation() {
  // new Date() donne la date système, getHours() l'heure (0 à 23)
  const heure = new Date().getHours();

  let message;
  let couleur;

  // Activité 1 : affichage conditionnel avec if / else
  if (heure < 12) {
    message = "Bonjour"; // matin
    couleur = "#04567F";
  } else if (heure < 18) {
    message = "Bonne après midi"; // après-midi
    couleur = "#0914A3";
  } else {
    message = "Bonne nuit"; // soir
    couleur = "#D90000";
  }

  // Activité 2 : style inline (notation camelCase, unité px par défaut)
  const styleObject = {
    fontSize: 100, // = 100px
  };
  styleObject.color = couleur; // styleObject.propriété = valeur

  return <h1 style={styleObject}>{message}</h1>;
}

export default Salutation;

/* Variante avec l'opérateur ternaire (condition ? exprSiVrai : exprSiFaux) :

   const message =
     heure < 12 ? "Bonjour" : heure < 18 ? "Bonne après midi" : "Bonne nuit";
*/
