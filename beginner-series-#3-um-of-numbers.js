function getSum(a, b)
{
   //Good luck!
  let tot = 0;
  if(a < b) {
   for(let y= a; y <= b; y++ ) {
    tot += y;     
   }
    return tot
   } else if(a > b) {
   for(let x = b; x <= a; x++ ){
     tot += x
   }
     return tot
   } else if(a === b) {
     return a
   }
    
       
}