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
var caesarShift = document.querySelector('#caesarShift');
var caesarResult = document.querySelector('#caesarResult');
var caesarList = document.querySelector('#caesarList');
var testAllShifts = document.querySelector('#testAllShifts');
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
        homeResult.textContent = 'Erreur : les clés doivent être numériques.';
        homePrivateKey.textContent = 'Aucune clé générée pour le moment.';
        return;
    }

    encryptedMessage = affineEncrypt(text, a, b);

    if(encryptedMessage.startsWith('Erreur')){
        homeResult.textContent = encryptedMessage;
        homePrivateKey.textContent = 'Aucune clé générée pour le moment.';
        return;
    }

    decryptKey = generateDecryptKey(a, b);

    homeResult.textContent = encryptedMessage;
    homePrivateKey.textContent = 'a = ' + decryptKey.a + ' | b = ' + decryptKey.b;
});

/* --------------------------------------- */
/* ------ Fonction de déchiffrement ------ */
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
/* ------------ Déchiffrement ------------ */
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
        homeDecryptResult.textContent = 'Erreur : les clés doivent être numériques.';
        return;
    }

    decryptedMessage = affineDecrypt(text, a, b);

    homeDecryptResult.textContent = decryptedMessage;
});





// /* ------------------------------------- */
// /* ------------- Fonctions ------------- */
// /* ------------------------------------- */

// /* ---- Manipulation String & Char  ---- */

// function charToNumber(char){
//     // Remarque :  On s'assure que tout le texte soit passé en majuscule car "a" et "A" n'ont pas le même code ASCII 
//     //             le 65 vient du fait que le code ASCII decimal pour "A" est 65.
//     return char.toUpperCase().charCodeAt(0) - 65;
// }

// function numberToChar(num){
//     return String.fromCharCode(num + 65);
// }

// function isValidText(text){
//     // .test renvoie un booléen si le schéma de "text" respecte du début (/^) à la fin ($/) la liste spécifiée en amont du "."
//     // Ici, il s'agit des lettres "a" à "z" ; "A" à "Z" ainsi que les espaces, tabulations et retours à la ligne
//     return /^[A-Za-z\s]+$/.test(text);
// }

// /* ------- Chiffrement message  ------- */

// function affineEncrypt(text, a, b){
//     var result = '';
//     var i = 0;

//     if(!isValidText(text)){
//         return "Erreur : seuls les lettres (A-Z) et les espaces sont autorisés.";
//     }

//     text = text.toUpperCase();

//     for(i = 0; i < text.length; i++){
//         var char = text[i];

//         if(char === ' '){
//             result += ' ';
//         } else {
//             var x = charToNumber(char);
//             var encrypted = (a * x + b) % 26;
//             result += numberToChar(encrypted);
//         }
//     }

//     return result;
// }

// /* ---- Génération clé déchriffrage  ---- */

// function modInverse(a, m){
//     var x = 1;

//     for(x = 1; x < m; x++){
//         if((a * x) % m === 1){
//             return x;
//         }
//     }

//     return null; // pas d'inverse modulaire
// }

// function generateDecryptKey(a, b){
//     var aInv = modInverse(a, 26);

//     if(aInv === null){
//         return null;
//     }

//     var bInv = (-aInv * b) % 26;

//     if(bInv < 0){
//         bInv += 26;
//     }

//     return {
//         a: aInv,
//         b: bInv
//     };
// }

// /* ------- Déchriffrage message ------- */

// function affineDecrypt(text, a, b){
//     var result = '';
//     var i = 0;

//     //validation
//     if(!isValidText(text)){
//         return "Erreur : utilisez uniquement des lettres (A-Z) et des espaces.";
//     }

//     text = text.toUpperCase();

//     // 🔑 calcul de l'inverse de a
//     var aInv = modInverse(a, 26);

//     if(aInv === null){
//         return "Erreur : la clé 'a' est invalide (non inversible modulo 26).";
//     }

//     // 🔁 parcours du texte
//     for(i = 0; i < text.length; i++){
//         var char = text[i];

//         // ➜ conserver les espaces
//         if(char === ' '){
//             result += ' ';
//         } else {
//             var x = charToNumber(char);

//             // Formule de déchiffrement
//             var decrypted = (aInv * (x - b)) % 26;

//             // Correction des valeurs négatives
//             if(decrypted < 0){
//                 decrypted += 26;
//             }

//             result += numberToChar(decrypted);
//         }
//     }

//     return result;
// }