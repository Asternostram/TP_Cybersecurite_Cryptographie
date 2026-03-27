/* --------------------------------------- */
/* ------- Fonction de déchiffrage- ------ */
/* --------------------------------------- */

function caesarDecrypt(text, caesarShift){
    var result = '';
    var currentChar = '';
    var value = 0;
    var decryptedValue = 0;
    var i = 0;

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

caesarForm.addEventListener('submit', function(event){
    var caesarShift = 0;
    var decryptedMessage = '';
    var text = '';
    
    event.preventDefault();

    caesarList.innerHTML = '';

    for(caesarShift = 0; caesarShift < 26; caesarShift++){
        text = caesarMessage.value;
        decryptedMessage = caesarDecrypt(text, caesarShift);

        caesarList.innerHTML += 'Décalage de '+caesarShift+' : '+decryptedMessage+'<br>';
    };
});