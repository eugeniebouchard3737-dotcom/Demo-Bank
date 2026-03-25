
// Simple balance animation
const balanceEl = document.querySelector(".balance");
let target = 14800000;
let current = 0;

function animate(){
  current += target / 60;
  if(current >= target){
    current = target;
  }
  balanceEl.textContent = "$" + Math.floor(current).toLocaleString();
  if(current < target){
    requestAnimationFrame(animate);
  }
}

animate();
