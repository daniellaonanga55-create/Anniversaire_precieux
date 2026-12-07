const enveloppe = document.getElementById("enveloppe"); // on récupère l'enveloppe
const carte = document.getElementById("carte"); // on récupère le fond qui montre le mot
const musique = document.getElementById("musique"); // on récupère la musique
const indice = document.getElementById("indice"); // on récupère la petite phrase
const fermer = document.getElementById("fermer"); // on récupère le bouton Fermer
const voirVideos = document.getElementById("voirVideos"); // on récupère le bouton des vidéos
const zoneVideo = document.getElementById("zoneVideo"); // on récupère la zone des vidéos
const lecteur = document.getElementById("lecteur"); // on récupère le lecteur vidéo
const compteur = document.getElementById("compteur"); // on récupère le texte "Souvenir 1 sur 4"

const listeVideos = ["video1.mp4", "video2.mp4", "video3.mp4", "video4.mp4"]; // les noms des 4 vidéos, dans l'ordre
let numero = 0; // numéro de la vidéo en cours (0 = la première)
let dejaOuverte = false; // au départ, l'enveloppe n'a pas encore été ouverte

function jouerVideo() { // cette fonction lance la vidéo en cours
  lecteur.src = listeVideos[numero]; // on choisit le fichier de la vidéo
  lecteur.play().catch(function () {}); // on lance la vidéo (sans erreur si elle ne marche pas)
  compteur.textContent = "Souvenir " + (numero + 1) + " sur " + listeVideos.length; // on écrit "Souvenir 1 sur 4"
} // fin de la fonction jouerVideo

enveloppe.addEventListener("click", function () { // quand on clique sur l'enveloppe
  if (dejaOuverte) { // si elle a déjà été ouverte
    carte.classList.add("visible"); // on réaffiche le mot
    if (zoneVideo.classList.contains("visible")) { // si les vidéos étaient déjà lancées
      lecteur.play().catch(function () {}); // on remet la vidéo en route
    } // fin du si des vidéos
    return; // on s'arrête ici
  } // fin du si

  dejaOuverte = true; // on note que l'enveloppe est ouverte
  enveloppe.classList.add("ouverte"); // on lance l'animation d'ouverture
  musique.play().catch(function () {}); // on lance la musique (sans erreur si elle ne marche pas)
  indice.textContent = "Quelqu'un t'a écrit un mot 💕"; // on change la petite phrase

  setTimeout(function () { // on attend un peu...
    carte.classList.add("visible"); // ...puis on affiche le mot
  }, 1500); // 1500 = 1,5 seconde
}); // fin du clic sur l'enveloppe

voirVideos.addEventListener("click", function () { // quand on clique sur "Voir nos souvenirs"
  voirVideos.style.display = "none"; // on cache le bouton
  zoneVideo.classList.add("visible"); // on montre la zone des vidéos
  numero = 0; // on commence par la première vidéo
  jouerVideo(); // on lance la vidéo
  zoneVideo.scrollIntoView({ behavior: "smooth" }); // on descend doucement jusqu'à la vidéo
}); // fin du clic sur le bouton des vidéos

lecteur.addEventListener("ended", function () { // quand une vidéo est terminée
  numero = numero + 1; // on passe à la vidéo suivante
  if (numero >= listeVideos.length) { // si on a fini les 4 vidéos
    numero = 0; // on revient à la première (mets un commentaire devant cette ligne pour t'arrêter à la fin)
  } // fin du si
  jouerVideo(); // on lance la vidéo suivante
}); // fin de la fin d'une vidéo

fermer.addEventListener("click", function () { // quand on clique sur Fermer
  carte.classList.remove("visible"); // on cache le mot
  lecteur.pause(); // on met la vidéo en pause (la musique continue)
  indice.textContent = "Clique sur l'enveloppe pour relire ton mot 💌"; // on change la petite phrase
}); // fin du clic sur Fermer
