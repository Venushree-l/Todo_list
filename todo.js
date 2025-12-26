let inp=document.querySelector("input");
let ul=document.querySelector("ul");
let btn=document.querySelector(".addbtn");
let delbtn=document.querySelectorAll(".btndel");




btn.addEventListener("click", function() {
      let item=document.createElement("li");
      item.innerText=inp.value;
      
      let del=document.createElement("button");
      del.innerText="delete";
      del.classList.add("btndel");


      del.addEventListener("click", function() {
      item.remove();
      });
      
      item.appendChild(del);
      ul.appendChild(item);
       


      
      inp.value=""; 
});
   
 for(let db of delbtn){
    db.addEventListener("click",function() {
    this.parentElement.remove();
});
 }
