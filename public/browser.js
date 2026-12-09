 // const { response } = require("../app");

console.log("FrontEnd JS ishga tushdi");
function itemTemplate(item) {
return `<li class="goal-item"> 
<span class="goal-text">${item.reja}</span>
 <span class="goal-actions"> 
 <button 
 data-id="${item._id}" 
 class="edit-goal"
  type="button">
   O'zgartirish 
 </button> 
 <button 
    data-id="${item._id}" 
    class="delete-goal" 
    type="button"> 
    O'chirish 
   </button> 
 </span> 
 </li>`;
}


let createField = document.querySelector("input");

document.getElementById("create-form").addEventListener("submit", function (e) {
    console.log("buttton bosildi");
    e.preventDefault();

axios
    .post("/create-itam", { reja: createField.value})
    .then((response) => {
        console.log("DATA:", response.data);
        const item = response.data.plan || response.data;
      document
      .getElementById("item-list")
      .insertAdjacentHTML("beforeend", itemTemplate(item));
      createField.value = "";
      createField.focus();
    })
    .catch(err =>{
        console.log("Iltimos qaytadan hartakat qling");
    });
});

document.addEventListener("click", function (e) {
    console.log("DELETE Click ishladi");
    //delete oprn
    console.log(e.target);
    if (e.target.classList.contains("delete-goal")) {
        if (confirm("Aniq uchirmoqchmsiz")) {
          axios
          .post("/delete-itam", {id: e.target.getAttribute("data-id") })
          .then((response) => {
            console.log(response.data);
            e.target.parentElement.parentElement.remove();
          })
          .catch((err)=> {
            console.log("Delete error:", err);
          });
           console.log("Iltimos qaytadan unrnib kuring");
     }
    }

    // edit oprn

    if (e.target.classList.contains("edit-goal")) {

    }
});