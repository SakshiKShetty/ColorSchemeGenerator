
let res=document.getElementById('result')
let btn=document.getElementById('get')

btn.addEventListener('click',function(){
    const seed=document.getElementById('seedcolor').value.substring(1);
const modecolor=document.getElementById('schmemode').value
    fetch(`https://www.thecolorapi.com/scheme?hex=${seed}&mode=${modecolor}&count=5`)
.then(response => response.json())
.then(data=>{
    res.innerHTML=""
    data.colors.map(function(color){
        return  res.innerHTML+=`
        <div id="show" style="background:${color.hex.value}">
        ${color.hex.value}
        </div>     
        `
        
    })
})    
})
