const b=document.getElementById('board'),st=document.getElementById('status');let cur='X',a=Array(9).fill(''),on=true;
const w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
for(let i=0;i<9;i++){let c=document.createElement('div');c.className='cell';c.onclick=()=>play(i,c);b.appendChild(c);}
function play(i,c){if(a[i]||!on)return;a[i]=cur;c.textContent=cur;
for(let x of w){let[p,q,r]=x;if(a[p]&&a[p]==a[q]&&a[q]==a[r]){st.textContent='Player '+cur+' Wins!';on=false;return;}}
if(a.every(v=>v)){st.textContent='Draw!';on=false;return;}
cur=cur=='X'?'O':'X';st.textContent='Player '+cur+"'s Turn";}
function resetGame(){a=Array(9).fill('');cur='X';on=true;st.textContent="Player X's Turn";document.querySelectorAll('.cell').forEach(c=>c.textContent='');}