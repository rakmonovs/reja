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