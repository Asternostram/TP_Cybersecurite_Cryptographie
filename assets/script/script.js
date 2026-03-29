/* ------------------------------------- */
/* --------- Sélection du DOM ---------- */
/* ------------------------------------- */

var homeCipherForm = document.querySelector('#homeCipherForm');
var homeMessage = document.querySelector('#homeMessage');
var homeA = document.querySelector('#homeA');
var homeB = document.querySelector('#homeB');
var homeResult = document.querySelector('#homeResult');
var homePrivateKey = document.querySelector('#homePrivateKey');
var resetHome = document.querySelector('#resetHome');

var homeDecryptForm = document.querySelector('#homeDecryptForm');
var homeDecryptMessage = document.querySelector('#homeDecryptMessage');
var homeDecryptA = document.querySelector('#homeDecryptA');
var homeDecryptB = document.querySelector('#homeDecryptB');
var homeDecryptResult = document.querySelector('#homeDecryptResult');
var resetHomeDecrypt = document.querySelector('#resetHomeDecrypt');

var caesarForm = document.querySelector('#caesarForm');
var caesarMessage = document.querySelector('#caesarMessage');
var caesarResult = document.querySelector('#caesarResult');
var caesarList = document.querySelector('#caesarList p');
var resetCaesar = document.querySelector('#resetCaesar');

/* -------------------------------------- */
/* -------- Fonctions utilitaires ------- */
/* -------------------------------------- */

function isValidText(text){
    return /^[A-Za-z ]+$/.test(text);
}

function charToNumber(char){
    return char.toUpperCase().charCodeAt(0) - 65;
}

function numberToChar(number){
    return String.fromCharCode(number + 65);
}

function modInverse(a, modulo){
    var i = 0;

    for(i = 1; i < modulo; i++){
        if((a * i) % modulo === 1){
            return i;
        }
    }

    return null;
}

function isValidAffineKey(a){
    return modInverse(a, 26) !== null;
}

function generateDecryptKey(a, b){
    var inverseA = modInverse(a, 26);
    var decryptB = 0;

    if(inverseA === null){
        return null;
    }

    decryptB = (-inverseA * b) % 26;

    if(decryptB < 0){
        decryptB += 26;
    }

    return {
        a: inverseA,
        b: decryptB
    };
}

/* -------------------------------------- */
/* -------- Fonction de chiffrage ------- */
/* -------------------------------------- */


function affineEncrypt(text, a, b){
    var result = '';
    var i = 0;
    var currentChar = '';
    var value = 0;
    var encryptedValue = 0;

    if(text.trim() === ''){
        return 'Erreur : veuillez saisir un message.';
    }

    if(!isValidText(text)){
        return 'Erreur : utilisez uniquement des lettres non accentuées et des espaces.';
    }

    if(!isValidAffineKey(a)){
        return 'Erreur : la clé publique a est invalide.';
    }

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        currentChar = text[i];

        if(currentChar === ' '){
            result += ' ';
        } else {
            value = charToNumber(currentChar);
            encryptedValue = (a * value + b) % 26;
            result += numberToChar(encryptedValue);
        }
    }

    return result;
}

/* -------------------------------------- */
/* -------------- Chiffrage ------------- */
/* -------------------------------------- */

homeCipherForm.addEventListener('submit', function(event){
    var text = '';
    var a = 0;
    var b = 0;
    var encryptedMessage = '';
    var decryptKey = null;

    event.preventDefault();

    text = homeMessage.value;
    a = parseInt(homeA.value);
    b = parseInt(homeB.value);

    if(isNaN(a) || isNaN(b)){
        homeResult.innerHTML = 'Erreur : les clés doivent être numériques.';
        homePrivateKey.innerHTML = 'Aucune clé générée pour le moment.';
        return;
    }

    encryptedMessage = affineEncrypt(text, a, b);

    if(encryptedMessage.startsWith('Erreur')){
        homeResult.innerHTML = encryptedMessage;
        homePrivateKey.innerHTML = 'Aucune clé générée pour le moment.';
        return;
    }

    decryptKey = generateDecryptKey(a, b);

    homeResult.innerHTML = encryptedMessage;
    homePrivateKey.innerHTML = 'a = ' + decryptKey.a + ' | b = ' + decryptKey.b;
});

/* --------------------------------------- */
/* ------- Fonction de déchiffrage- ------ */
/* --------------------------------------- */

function affineDecrypt(text, a, b){
    var result = '';
    var i = 0;
    var currentChar = '';
    var value = 0;
    var decryptedValue = 0;

    if(text.trim() === ''){
        return 'Erreur : veuillez saisir un message.';
    }

    if(!isValidText(text)){
        return 'Erreur : utilisez uniquement des lettres non accentuées et des espaces.';
    }

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        currentChar = text[i];

        if(currentChar === ' '){
            result += ' ';
        } else {
            value = charToNumber(currentChar);
            decryptedValue = (a * value + b) % 26;
            result += numberToChar(decryptedValue);
        }
    }

    return result;
}

/* --------------------------------------- */
/* ------------- Déchiffrage ------------- */
/* --------------------------------------- */

homeDecryptForm.addEventListener('submit', function(event){
    var text = '';
    var a = 0;
    var b = 0;
    var decryptedMessage = '';

    event.preventDefault();

    text = homeDecryptMessage.value;
    a = parseInt(homeDecryptA.value);
    b = parseInt(homeDecryptB.value);

    if(isNaN(a) || isNaN(b)){
        homeDecryptResult.innerHTML = 'Erreur : les clés doivent être numériques.';
        return;
    }

    decryptedMessage = affineDecrypt(text, a, b);

    homeDecryptResult.innerHTML = decryptedMessage;
});

/* ---------------------------------------- */
/* ----------- Vider les champs ----------- */
/* ---------------------------------------- */

// Chiffrement agent
resetHome.addEventListener('click' ,() => {
    homeMessage.value = '';
    homeA.value = '';
    homeB.value = '';
    homeResult.innerHTML = 'Aucun résultat pour le moment.';
    homePrivateKey.innerHTML = 'Aucune clé générée pour le moment.';
});

// Déchiffrement agent
resetHomeDecrypt.addEventListener('click' ,() => {
    homeDecryptMessage.value = '';
    homeDecryptA.value = '';
    homeDecryptB.value = '';
    homeDecryptResult.innerHTML = 'Aucun résultat pour le moment.';
});

// Décryptage César
resetCaesar.addEventListener('click' ,() => {
    caesarMessage.value = '';
    caesarResult.innerHTML = 'Aucun résultat pour le moment.';
    caesarList.innerHTML = 'Aucune proposition pour le moment.';
});