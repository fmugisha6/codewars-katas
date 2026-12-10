function lostSheep(friday,saturday,total){
  //your code here
  let tempFriday = 0; 
    for(let x = 0; x < friday.length; x++) {
      tempFriday += friday[x];
    } 
   let tempSaturday = 0;
    for(let y= 0; y < saturday.length;y++) {
       tempSaturday += saturday[y];
    }
    const sheepLost = total - (tempSaturday + tempFriday);
  return sheepLost;
}