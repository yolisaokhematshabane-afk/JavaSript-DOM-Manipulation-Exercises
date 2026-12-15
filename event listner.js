const button = document.querySelector('#generatebutton');
const randomItems = document.querySelectorAll('#ingredientsList li');
const spellArea = document.querySelector('#spellArea');

button.addEventListener('click', () => {
    if (randomItems.length === 0) return;

    function getRandomColor(){
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    const randomIndex = Math.floor(Math.random() * randomItems.length);
    const selectedItem = randomItems[randomIndex].textContent;
    spellArea.style.backgroundColor = getRandomColor();

    button.disabled = true;
    let count = 0;
    spellArea.textContent = count;

    const timer = setInterval(() => {
        count++;
        spellArea.textContent = count;

        if (count === 3) {
            clearInterval(timer);
            setTimeout(() => {
                spellArea.textContent = selectedItem;
                button.disabled = false;
            }, 1000);
        }
    }, 1000);
});
