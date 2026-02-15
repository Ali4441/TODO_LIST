window.addEventListener("load", () => {


  const main = document.querySelector(".main");
  const Inputes = document.querySelector("#Inputes");
  const Addbtn = document.querySelector("#Addbtn");


  const card = document.createElement("div");
  card.className = "card2";
  main.appendChild(card);



  Addbtn.addEventListener("click", () => {
    let value = Inputes.value.trim();
    console.log(Inputes)
    if (value.trim() === "") {
      alert("please enter sameting!");
      return;
    };
    if (value.length >= 50) {
      alert("Only 60 characters are valid!");
      return;
    };


    // card create karo


    const infoContainer = document.createElement("div");
    infoContainer.className = "infocontaner";

    const para = document.createElement("p");
    para.textContent = value;

    const btnContainer = document.createElement("div");
    btnContainer.className = "btn-conateiner";

    const editBtn = document.createElement("button");
    editBtn.className = "btn editbtn";
    editBtn.textContent = "EDIT";
    editBtn.addEventListener("click", () => {
      para.style.textDecoration = "";
      compBtn.style.color = "#f3d382"
    });

    const compBtn = document.createElement("button");
    compBtn.className = "btn compbtn";
    compBtn.textContent = "COMPLETED";

    compBtn.addEventListener("click", () => {
      para.style.textDecoration = "line-through";
      compBtn.style.color = "blue"
    });



    const delBtn = document.createElement("button");
    delBtn.className = "btn deltbtn";
    delBtn.textContent = "DELETE";

    delBtn.addEventListener("click", () => {
      infoContainer.style.display = "none";
    });

    // append buttons
    btnContainer.append(editBtn, compBtn, delBtn);

    // assemble card
    infoContainer.append(para, btnContainer);
    card.appendChild(infoContainer);


    // input clear
    Inputes.value = "";


  });

})