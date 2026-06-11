

const pageConnexion   = document.querySelector('.conteneur');
const pageInscription = document.querySelector('.conteneur1');
const pageBoutique    = document.querySelector('.conteneur2');

pageInscription.style.display = 'none';
pageBoutique.style.display = 'none';

function changerPage(pageACacher, pageAAfficher, typeAffichage = 'flex') {
    pageACacher.style.display = 'none';
    pageAAfficher.style.display = typeAffichage;
}

const btnAllerInscription = pageConnexion.querySelector('.basa');
btnAllerInscription.addEventListener('click', function(e) {
    e.preventDefault();
    changerPage(pageConnexion, pageInscription, 'flex');
});

const btnAllerConnexion = pageInscription.querySelector('.basa');
btnAllerConnexion.addEventListener('click', function(e) {
    e.preventDefault();
    changerPage(pageInscription, pageConnexion, 'flex');
});

const btnRetourBoutique = document.querySelector('.pat1');
btnRetourBoutique.addEventListener('click', function(e) {
    e.preventDefault();
    changerPage(pageBoutique, pageConnexion, 'flex');
});


let listeComptes = JSON.parse(localStorage.getItem('comptesUtilisateurs')) || [];
const btnSoumettreInscription = pageInscription.querySelector('.cnx1');
const champsPrenomNom          = pageInscription.querySelectorAll('.pr');       
const champsInfosGenerales     = pageInscription.querySelectorAll('.email1'); 

btnSoumettreInscription.addEventListener('click', function(e) {
    e.preventDefault(); 
    
    const prenom       = champsPrenomNom[0].value.trim();
    const nom          = champsPrenomNom[1].value.trim();
    const email        = champsInfosGenerales[0].value.trim();
    const mdp          = champsInfosGenerales[1].value;
    const mdpConfirme  = champsInfosGenerales[2].value;

    if (!prenom || !nom || !email || !mdp || !mdpConfirme) {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    const emailExiste = listeComptes.some(compte => compte.email === email) || email === "araya@test.com";
    if (emailExiste) {
        alert("Cette adresse e-mail est déjà utilisée !");
        changerPage(pageInscription, pageConnexion, 'flex');
        return;
    }

    if (mdp.length < 8) {
        alert("Le mot de passe doit contenir au moins 8 caractères !");
        return;
    }

    if (mdp !== mdpConfirme) {
        alert("Les mots de passe ne correspondent pas !");
        return;
    }

    const nouveauCompte = { prenom, nom, email, mdp };
    
    listeComptes.push(nouveauCompte); 
    localStorage.setItem('comptesUtilisateurs', JSON.stringify(listeComptes)); 

    alert("Inscription réussie !");
    
    champsPrenomNom[0].value = ""; champsPrenomNom[1].value = "";
    champsInfosGenerales[0].value = ""; champsInfosGenerales[1].value = ""; champsInfosGenerales[2].value = "";

  
    changerPage(pageInscription, pageConnexion, 'flex');
});


const btnSoumettreConnexion = pageConnexion.querySelector('.cnx');
const champsConnexion       = pageConnexion.querySelectorAll('.email1'); 

btnSoumettreConnexion.addEventListener('click', function(e) {
    e.preventDefault(); 
    
    const emailSaisi = champsConnexion[0].value.trim();
    const mdpSaisi   = champsConnexion[1].value;

   
    if (!emailSaisi || !mdpSaisi) {
        alert("Veuillez remplir tous les champs pour vous connecter !");
        return;
    }

    const compteValide  = listeComptes.find(compte => compte.email === emailSaisi && compte.mdp === mdpSaisi);
    const estCompteTest = (emailSaisi === "araya@test.com" && mdpSaisi === "12345678");


    if (compteValide || estCompteTest) {
        changerPage(pageConnexion, pageBoutique, 'block'); 
        
        champsConnexion[0].value = "";
        champsConnexion[1].value = "";
    } else {
        alert("Email ou mot de passe incorrect...");
    }
});