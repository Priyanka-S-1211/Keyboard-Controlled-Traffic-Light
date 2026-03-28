const r = document.querySelector("#red")
const y = document.querySelector("#yellow")
const g = document.querySelector("#green")
const bt = document.querySelector("#btn")


document.addEventListener('keydown',(event)=>{
    console.log(event.key)
    reset();
    if(event.key === 'ArrowUp')
    {
        r.style.backgroundColor = "red"
    }
    else if(event.key === 'ArrowDown')
    {
        y.style.backgroundColor = "yellow" 
    }
    else if(event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    {
        g.style.backgroundColor = "green"
    }
})
function reset(){
    r.style.backgroundColor = "white";
    y.style.backgroundColor = "white";
    g.style.backgroundColor = "white";
}
bt.addEventListener('click',reset);
