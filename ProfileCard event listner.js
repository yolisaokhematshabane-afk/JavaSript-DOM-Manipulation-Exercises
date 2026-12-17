
const updateNameBtn = document.querySelector('#updateNameBtn');
const profileName = document.querySelector('#profileName');
const profileRole = document.querySelector('#profileRole');
const updateRoleBTN =document.querySelector('#updateRoleBTN');
const toggleStatusBtn = document.querySelector('#toggleStatusBtn');
const profileBio = document.querySelector('#profileBio');


updateNameBtn.addEventListener('click',() => {
        const newName = prompt ("enter a new name:")
        if (newName){
           profileName.textContent = newName}
})

updateRoleBTN.addEventListener('click',() => {
        const newRole = prompt ("enter your  new role:")
        if (newRole){
           profileName.textContent = newRole}
})
const profileCard = document.querySelector('#profileCard')


toggleStatusBtn.addEventListener('click', ()=> {
        profileCard.classList.toggle('active-status');
})


const changeImageBtn = document.querySelector('#changeImageBtn')
const profileImage = document.querySelector('#profileImage')

changeImageBtn.addEventListener('click', ()=>{
    const newImage = prompt('Type new image link')
       if (newImage)
        profileImage = newImage
})