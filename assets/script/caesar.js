/* --------------------------------------- */
/* --------- Fonctions de crible --------- */
/* --------------------------------------- */

// Paires impossibles
function hasNoImpossiblePairs(text){
    var forbiddenPairs = ['ZX','QZ','JQ','WX','KQ','QJ','VQ','ZQ'];
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < forbiddenPairs.length; i++){
        if(text.includes(forbiddenPairs[i])){
            return false;
        }
    }

    return true;
}

// Q non suivi de U
function isQFollowedByU(text){
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        if(text[i] === 'Q'){
            if(text[i+1] !== 'U'){
                return false;
            }
        }
    }

    return true;
}

// Voyelles consécutives
function hasValidVowelSequence(text){
    var vowels = 'AEIOUY';
    var count = 0;
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        var char = text[i];

        if(char === ' '){
            count = 0;
        };

        if(vowels.includes(char)){
            count++;
            if(count > 3){
                return false;
            }
        } else {
            count = 0;
        }
    }

    return true;
}

// Consonnes consécutives
function hasValidConsonantSequence(text){
    var vowels = 'AEIOUY';
    var count = 0;
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        var char = text[i];

        if(char === ' '){
            count = 0;
        };

        if(!vowels.includes(char)){
            count++;
            if(count > 4){
                return false;
            }
        } else {
            count = 0;
        }
    }

    return true;
}

// Ratio de voyelles
function hasValidVowelRatio(text){
    var vowels = 'AEIOUY';
    var vowelCount = 0;
    var letterCount = 0;
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        var char = text[i];

        if(char === ' ') continue;

        letterCount++;

        if(vowels.includes(char)){
            vowelCount++;
        }
    }

    if(letterCount === 0){
        return false;
    }

    var ratio = vowelCount / letterCount;

    if(ratio < 0.2 || ratio > 0.7){
        return false;
    }

    return true;
}

// Ratio de consonnes
function hasValidConsonantRatio(text){
    var vowels = 'AEIOUY';
    var consonantCount = 0;
    var letterCount = 0;
    var i = 0;

    text = text.toUpperCase();

    for(i = 0; i < text.length; i++){
        var char = text[i];

        if(char === ' ') continue;

        letterCount++;

        if(!vowels.includes(char)){
            consonantCount++;
        }
    }

    if(letterCount === 0){
        return false;
    }

    var ratio = consonantCount / letterCount;

    if(ratio < 0.3 || ratio > 0.8){
        return false;
    }

    return true;
}

/* --------------------------------------- */
/* ------ Fonction ULTIME de crible ------ */
/* --------------------------------------- */

function isPlausible(text){
    return (
        hasNoImpossiblePairs(text) &&
        isQFollowedByU(text) &&
        hasValidVowelSequence(text) &&
        hasValidConsonantSequence(text) &&
        hasValidVowelRatio(text) &&
        hasValidConsonantRatio(text)
    );
}

/* --------------------------------------- */
/* ------- Fonction de déchiffrage- ------ */
/* --------------------------------------- */

function caesarDecrypt(text, caesarShift){
    var result = '';
    var currentChar = '';
    var value = 0;
    var decryptedValue = 0;
    var i = 0;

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
            decryptedValue = (value - caesarShift) % 26;
            if (decryptedValue<0){
                decryptedValue += 26;
            }
            result += numberToChar(decryptedValue);
        }
    }

    return result;
}

/* --------------------------------------- */
/* ------------- Déchiffrage ------------- */
/* --------------------------------------- */

caesarForm.addEventListener('submit', (event) => {
    var caesarShift = 0;
    var decryptedMessage = '';
    var text = '';
    caesarList.innerHTML = ''; 
    
    event.preventDefault();
    
    for(caesarShift = 0; caesarShift < 26; caesarShift++){
        text = caesarMessage.value;

        // test input vide
        if(text.trim() === ''){
            caesarResult.innerHTML = 'Erreur : veuillez saisir un message.';
            caesarList.innerHTML = 'Aucune proposition pour le moment.'; 
            return;
        }
        decryptedMessage = caesarDecrypt(text, caesarShift);

        // Affichage liste criblée
        if (isPlausible(decryptedMessage)){
            caesarResult.innerHTML = caesarShift+' est le décalage le plus probable :\"'+decryptedMessage+'\"';
        };

        // Affichage liste entière
        caesarList.innerHTML += 'Décalage de '+caesarShift+' : '+decryptedMessage+'<br>';
    };
});