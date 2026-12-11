/* function twiceAsOld(a, b) {
  return a>2*b ? a-2*b : 2*b-a;
} */
function twiceAsOld(dadYearsOld, sonYearsOld) {
  // your code here
  // f= 40  s = 15
  let twiceAge = sonYearsOld * 2
  let yearsDad = dadYearsOld - twiceAge
  if(yearsDad < 0) {
    yearsDad *= -1
  }
  return yearsDad
}