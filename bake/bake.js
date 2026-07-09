gsap.from('.navbar', {y: -90, duration: 2})
gsap.from('#inputField', {duration: 3, opacity: 0, delay: 2})

const search = document.querySelector('#inputField');
const rezepte = document.querySelectorAll('.plan');

search.addEventListener('keyup', function(event){
    const word = event.target.value.toLowerCase();

    rezepte.forEach(item => {
        const matches = item.querySelector('.list').textContent.toLowerCase().includes(word)
            || item.querySelector('h3').textContent.toLowerCase().includes(word);
        item.style.display = matches ? 'flex' : 'none';
    })
})