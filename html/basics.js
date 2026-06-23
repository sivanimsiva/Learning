let kitchenInput = document.getElementById('kitchen-input');
let addBtn = document.getElementById('add-btn');
let kitchenItemsList=document.getElementById('kitchen-items-list')


function addKitchenItems(){
    let kitchenInputData = kitchenInput.value;

  //create dom elemests

    let li=document.createElement('li');
    li.innerText=kitchenInputData;
    kitchenItemsList.appendChild(li);
    kitchenInput.value='';
    kitchenInput.focus();
    li.style.cssText='animation-name:slideIn;';



  //create trash button

    trashBtn=document.createElement('i');
    trashBtn.classList.add('fa','fa-trash'); 
    li.appendChild(trashBtn);
    console.log(trashBtn);
}   
function removeKitchenItem(){
   let item=li;
   item.remove();
   console.log('li');
}

//add an evetlistener to add button
addBtn.addEventListener('click',addKitchenItems);
trashBtn.addEventListener('click',removeKitchenItem);


 