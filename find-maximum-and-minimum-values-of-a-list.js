var min = function(list){
  let min = list[0]
    for(let x = 0; x < list.length; x++) {
      if (min > list[x]) {
      min = list[x]
   }
 }
    return min;
}

var max = function(list){
    let max = list[0]
    for(let x = 0; x < list.length; x++) {
     if(max < list[x]) {
       max = list[x]
     } 
 }
    return max;
}