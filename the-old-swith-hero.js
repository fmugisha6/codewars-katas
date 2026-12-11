function vowel2index(str) {
   //code me
  var newVowel = str.split("")
  for(let count = 0; count < newVowel.length; count++) {
            if(newVowel[count].toLowerCase() === 'i') {
            newVowel[count] = count + 1
        } else if(newVowel[count].toLowerCase() === 'a') {
            newVowel[count] = count + 1
        } else if(newVowel[count].toLowerCase() === 'e') {
            newVowel[count] = count + 1
        } else if(newVowel[count].toLowerCase() === 'u'){
            newVowel[count] = count + 1
        } else if(newVowel[count].toLowerCase() === 'o'){
            newVowel[count] = count + 1
        }
}
  let finalStr = newVowel.join("")
  return finalStr

}