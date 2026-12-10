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


let createField = document.querySelector("#create-fild");
// CREATE codes
document.getElementById("create-form").addEventListener("submit", function (e) {
    console.log("buttton bosildi");
    e.preventDefault();

axios
    // CREATE POST: forma ichidagi reja matnini /create-itam route'iga JSON ko'rinishida yuboradi.
    // Server yangi rejani MongoDB bazaga qo'shadi va yaratilgan rejani javob sifatida qaytaradi.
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

// document.addEventListener: sahifadagi barcha click hodisalarini kuzatadi.
// Hamma rejalar o'chirish tugmasi ham shu umumiy click listener ichidan tekshiriladi.
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("clear-goals")) {
      if (confirm("Aniq hammasini uchirmoqchimsiz?")) {
        const requests = [...document.querySelectorAll(".delete-goal[data-id]")]
          .map((button) => axios.post("/delete-itam", { id: button.dataset.id }));

        Promise.all(requests)
          .then(() => document.getElementById("item-list").replaceChildren())
          .catch((err) => console.log("Delete all error:", err));
      }
      return;
    }

    console.log("DELETE Click ishladi");
    // DELETE VAZIFASI: foydalanuvchi reja kartasidagi O'chirish tugmasini bosganda ID yuboradi,
    // server bazadan mos rejani o'chiradi va sahifadagi kartani olib tashlaydi.
    console.log(e.target);
      if (e.target.classList.contains("delete-goal")) {
        if (confirm("Aniq uchirmoqchimsiz")) {
          axios
          // DELETE POST: bosilgan elementning data-id qiymatini /delete-itam route'iga yuboradi.
          // Server shu ID ga ega rejani MongoDB dan o'chiradi.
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

    // EDIT VAZIFASI: foydalanuvchi O'zgartirish tugmasini bosganda yangi matn so'raydi,
    // bazaga yangi rejani yuboradi va sahifadagi matnni yangilaydi.
    if (e.target.classList.contains("edit-goal")) {
      const id = e.target.getAttribute("data-id");
      const goalText = e.target.closest(".goal-item").querySelector(".goal-text");
      const newGoal = prompt(goalText.textContent, goalText.textContent);

      if (newGoal) {
        axios
          .post("/edit-item", { id: id, goal: newGoal })
          .then((response) => {
            console.log(response.data);
            goalText.textContent = newGoal;
          })
          .catch((err) => {
            console.log("Edit error:", err);
          });
      }
    }
    
});