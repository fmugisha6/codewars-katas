function fakeBin(x){
  let newString = x.split("")
  for(let x =0;x < newString.length; x++) {
    let tranNum = Number(newString[x])
    if(tranNum < 5) {
      tranNum = 0
    } else if (tranNum > 5) {
       tranNum = 1
    } else if (tranNum === 5) {
      tranNum = 1
    }
    newString[x] = tranNum.toString()     
  }
  
  let result = newString.join("")
  return result
}