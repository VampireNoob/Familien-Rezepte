gsap.fromTo('#btn', {opacity: 0, scale: 0}, {duration: 1, delay: 0.5, opacity: 1, scale: 1})
gsap.fromTo('#module_inner', {opacity: 0, scale: 0, rotation: 720}, {duration: 1, delay: 0.5, opacity: 1, scale: 1, rotation: 0})

const button = document.querySelector('#btn');
const particles = document.querySelector('#particles-js');
const player = document.querySelector('#player');

let timeID = null;

button.addEventListener('click', timer);

function timer() {
    // Falls schon ein Timer läuft: stoppen, bevor ein neuer startet
    if (timeID) {
        clearInterval(timeID);
        timeID = null;
    }

    const minute = Number(document.querySelector('#minute').value);
    const second = Number(document.querySelector('#second').value);
    const hour = Number(document.querySelector('#hour').value);

    let amountTime = ((hour * 60 * 60) + (minute * 60) + second);

    function calculate() {
        const countDown = document.querySelector('#countDown');

        let displayHour = Math.floor(amountTime/3600%60);
        let displayMinute = Math.floor(amountTime/60%60);
        let displaySecond = amountTime%60;

        if (displaySecond < 10) displaySecond = '0' + displaySecond;
        if (displayMinute < 10) displayMinute = '0' + displayMinute;
        if (displayHour < 10) displayHour = '0' + displayHour;

        countDown.style.display = 'block';
        countDown.textContent = `${displayHour} : ${displayMinute} : ${displaySecond}`;
        amountTime--;

        if (amountTime < 0) {
            clearTimer();
            player.play();
            amountTime = 0;
        }

        function clearTimer () {
            clearInterval(timeID);
            timeID = null;
            const containerButtton = document.querySelector('#containerButton');
            const newButton = document.createElement('button');
            const head = document.querySelector('h1');
            head.innerHTML = 'Die Zeit ist um!'
            newButton.textContent = 'Neu Starten';
            newButton.classList.add('btnStyle');
            containerButtton.appendChild(newButton);
            newButton.addEventListener('click', () => {
            location.reload();
            })
        }
    }
    timeID = setInterval(calculate, 1000);
}


// Fliegende Kuchen
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 20,
            "density": {
                "enable": true,
                "value_area": 1800
            }
        },
        "color": {
            "value": "#ffffff"
        },
        "shape": {
            "type": "image",
            "stroke": {
                "width": 3,
                "color": "#fff"
            },
            "polygon": {
                "nb_sides": 5
            },
            "image": {
                "src": "logo.jpg",
                "width": 45,
                "height": 45
            }
        },
        "opacity": {
            "value": 0.7,
            "random": false,
            "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 15,
            "random": false,
            "anim": {
                "enable": false,
                "speed": 30,
                "size_min": 0.1,
                "sync": false
            }
        },
        "line_linked": {
            "enable": false,
            "distance": 50,
            "color": "#ffffff",
            "opacity": 0.6,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 5,
            "direction": "",
            "random": true,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": true,
                "rotateX": 300,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": false,
                "mode": "bubble"
            },
            "onclick": {
                "enable": false,
                "mode": "repulse"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 150,
                "line_linked": {
                    "opacity": 1
                }
            },
            "bubble": {
                "distance": 200,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
            },
            "repulse": {
                "distance": 200,
                "duration": 0.2
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
})