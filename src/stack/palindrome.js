function palindrome(str){

    reverse = '';
    for(let i = str.length -1 ; i >= 0 ; i--){
        reverse += str[i];
    }

    return str.replaceAll(' ', '').toLowerCase() === reverse.replaceAll(' ', '').toLowerCase()

}