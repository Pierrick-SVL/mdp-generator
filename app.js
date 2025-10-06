const mdp = document.querySelector("#mot-de-passe");
const copyButton = document.querySelector("#copy-button");
const sliderSize = document.querySelector("#mdp-size");
const sliderSizeValue = document.querySelector("#mdp-size-value");
const check1 = document.querySelector("#check1");
const check2 = document.querySelector("#check2");
const check3 = document.querySelector("#check3");
const check4 = document.querySelector("#check4");
const generateButton = document.querySelector("#generate-button");
const generateButtonMessage = document.querySelector("#msg-generate");
const copyMessage = document.querySelector("#msg-copy");

const minuscules = "abcdefghijklmnopqrstuvwxyz";
const majuscules = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const chiffres = "0123456789";
const symboles = "!@#$%^&*_-+=?";

sliderSizeValue.textContent = sliderSize.value;
copyButton.disabled = true;

sliderSize.addEventListener("input", () => {
sliderSizeValue.textContent = sliderSize.value;
})

generateButton.addEventListener("click", () => {
    const auMoinsUnCoche = check1.checked || check2.checked || check3.checked || check4.checked;

    if (!auMoinsUnCoche) {
        generateButtonMessage.classList.remove("is-hidden")
    } else {
        generateButtonMessage.classList.add("is-hidden")
        genererMotDePasse();
    }
})

function genererMotDePasse() {
let pool = "";
let password = "";

if (check1.checked) {
    pool += minuscules;
}

if (check2.checked) {
    pool += majuscules;
}

if (check3.checked) {
    pool += chiffres;
}

if (check4.checked) {
    pool += symboles
}

let selected = [];

    if (check1.checked) {
        selected.push(minuscules)
    } if (check2.checked) {
         selected.push(majuscules)
    } if (check3.checked) {
        selected.push(chiffres)
    } if (check4.checked) {
         selected.push(symboles)
    }

    let chars = [];

for (let i = 0 ; i < selected.length ; i++) {
    let alphabet = selected[i]
   let index = Math.floor( Math.random()*alphabet.length);
   let character = alphabet[index]

   chars.push(character);
}

let longueur = Number(sliderSize.value);
let manque = longueur - chars.length;

for (let k = 0 ; k < manque ; k++) {
   let indexAleatoire = Math.floor( Math.random()*pool.length);
   let character = pool[indexAleatoire]

   chars.push(character);
}

for (let i = chars.length - 1 ; i > 0 ; i--) {
   let j = Math.floor(Math.random() * (i + 1));
let echange = chars[i]
chars[i] = chars [j]
chars[j] = echange
}

password = chars.join("");
mdp.value = password;
copyButton.disabled = false;
}

copyButton.addEventListener("click", () => {
    if (mdp.value === "") {
        return;
    }

    navigator.clipboard.writeText(mdp.value) 
        .then(() => {
copyMessage.textContent = "Copié !"
copyMessage.classList.remove("is-hidden");

        })

        .catch((err) => {
            copyMessage.textContent = "Erreur !"
        })  
})