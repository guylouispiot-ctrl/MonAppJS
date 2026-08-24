const btnVariables = document.getElementById("btnVariables");
const btnBoucles = document.getElementById("btnBoucles");
const btnConditions = document.getElementById("btnConditions");
const btnTableau = document.getElementById("btnTableaux");
const btnObjets = document.getElementById("btnObjets");
const titre = document.getElementById("titre");
const exercice = document.getElementById("exercice");
function executerCode() {
    const zone = document.getElementById("code");
    const codeUtilisateur = zone.value;
    const consoleZone = document.getElementById("console");
    consoleZone.textContent = "";
    const workerCode = `
            self.onmessage = function(event) {
    const code = event.data;
        let nombreDeLogs = 0;
    const limiteLogs = 1000; 
            console.log = function(message) { nombreDeLogs++;
        if (nombreDeLogs > limiteLogs){
            self.postMessage({
                type: "tooManyLogs"});
            return;}
            self.postMessage({
            type: "console",
            message: String(message)
            });
};          
            try {eval(code);
            self.postMessage({type: "finished"});
            } 
            catch (erreur) {
            self.postMessage({
            type: "error",
            message: erreur.name + ": " + erreur.message
            });
            }
        };
`;
const blob = new Blob([workerCode], {type: "application/javascript"});
const worker = new Worker(URL.createObjectURL(blob));
const timeout = setTimeout(function() {
        worker.terminate();
        consoleZone.textContent += "⚠️ Programme arrêté : temps maximum dépassé.\n";}, 2000);
        worker.onmessage = function(event) {
    if (event.data.type === "console") {
        consoleZone.textContent +=
        event.data.message + "\n";}
    if (event.data.type === "finished") {
            clearTimeout(timeout);
            worker.terminate();}
    if (event.data.type === "error") {
            clearTimeout(timeout);
        consoleZone.textContent +=
            "❌ " + event.data.message + "\n";
            worker.terminate();}
    if (event.data.type === "tooManyLogs"){
        clearTimeout(timeout);
        consoleZone.textContent += "⚠️ Trop de messages dans la console. Programme arrêté.\n";
        worker.terminate();
    }

    };
    worker.onerror = function() {

        clearTimeout(timeout);

        consoleZone.textContent +=
            "❌ Une erreur est survenue.\n";

        worker.terminate();

    };
    worker.postMessage(codeUtilisateur);
}



btnVariables.addEventListener("click", function() {
    titre.textContent = "Exercices sur les Variables";
    exercice.innerHTML = `
        <h3>Exercice — Les variables</h3>
        <p>Crée 4 variables : Ton prénom, ton âge, ta ville, et si tu aimes le café : oui ou non.</p>
        <p>Résultat attendu :"Ton prénom", "âge" ans, habite à "ta ville". Aime le café ou non.</p>
        <p>Exemple : Sofia, 25 ans, habite à Lyon. Aime le café : true</p>
        <div id="Indice"></div>
        <p>Ecris ton code JavaScript :</p>
        <textarea id="code"></textarea>
        <br><br>
        <button class="Executer">Executer</button>
        <button class="Indice">💡Indice</button>
        <h3>CONSOLE :</h3>
        <div class="console-window">
        <div class="console-bar">
        <span>Terminal</span>
        <div class="console-buttons">
            <span>−</span>
            <span>□</span>
            <span>×</span>
        </div>
        </div>
        <div id="console"></div>

</div>`;
const btnIndice = document.querySelector(".Indice");
const Indice = document.getElementById("Indice");
let niveauIndice = 0;
    btnIndice.addEventListener("click", function() {

        niveauIndice++;

        if (niveauIndice === 1) {
        Indice.textContent = "💡 Indice : utilise **let** ou **const** pour ta variable";
        }

        else if (niveauIndice === 2) {
        Indice.textContent = "💡 Indice : utilise une chaîne modèle avec tes variables";
        }

        else if (niveauIndice === 3) {
        Indice.textContent = '💡 Exemple : console.log(prenom + ", " + age + " ans, habite à " + ville + ". Aime le café : " + aimeLeCafe)';
        }
});
const btnExecuter = document.querySelector(".Executer");

btnExecuter.addEventListener("click", function () {
    executerCode();
});
});




btnBoucles.addEventListener("click", function() {
    titre.textContent = "Exercices sur les Boucles";
    exercice.innerHTML = `
        <h3>Exercices — Les Boucles</h3>
        <p>Affiche la table de 7, de 1 à 10, sous la forme : 7 x 1 = 7, 7 x 2 = 14 </p>
        <div id="Indice"></div>
        <p>Ecris ton code JavaScript :</p>
        <textarea id="code"></textarea>
        <br><br>
        <button class="Executer">Executer</button>
        <button class="Indice">💡Indice</button>
        <h3>CONSOLE :</h3>
        <div class="console-window">
        <div class="console-bar">
        <span>Terminal</span>
        <div class="console-buttons">
            <span>−</span>
            <span>□</span>
            <span>×</span>
        </div>
        </div>
        <div id="console"></div>

</div>`;
const btnIndice = document.querySelector(".Indice");
const Indice = document.getElementById("Indice");
let niveauIndice = 0;
    btnIndice.addEventListener("click", function() {

        niveauIndice++;

        if (niveauIndice === 1) {
        Indice.textContent = "💡 Indice : Utilise **for**";
        }

        else if (niveauIndice === 2) {
        Indice.textContent = "💡 Exemple de boucles : for(let i = 1; i <= 10; i++)";
        }

        else if (niveauIndice === 3) {
        Indice.textContent = '💡 Résultat attendu : **const table = 7** puis une boucle de 1 à 10 avec **console.log(table * i)**';
        }
});
const zone = document.getElementById("code");
const btnExecuter = document.querySelector(".Executer")
const consoleZone = document.getElementById("console");
    btnExecuter.addEventListener("click", function () {
        consoleZone.textContent = "";
const ancienneConsoleLog = console.log;
        console.log = function (message){
            consoleZone.textContent += message +"\n";
        };
        eval(zone.value);
        console.log = ancienneConsoleLog 
    });
});




btnConditions.addEventListener("click", function(){
    titre.textContent = "Exercices sur les Conditions"
    exercice.innerHTML = `
        <h3>Exercices — Les Conditions</h3>
        <p>Écris un code qui affiche « pair » ou « impair » selon la valeur d'un nombre.</p>
        <div id="Indice"></div>
        <p>Ecris ton code JavaScript :</p>
        <textarea id="code"></textarea>
        <br><br>
        <button class="Executer">Executer</button>
        <button class="Indice">💡Indice</button>
        <h3>CONSOLE :</h3>
        <div class="console-window">
        <div class="console-bar">
        <span>Terminal</span>
        <div class="console-buttons">
            <span>−</span>
            <span>□</span>
            <span>×</span>
        </div>
        </div>
        <div id="console"></div>

</div>`;

const btnIndice = document.querySelector(".Indice");
const Indice = document.getElementById("Indice");
let niveauIndice = 0;
    btnIndice.addEventListener("click", function() {

        niveauIndice++;

        if (niveauIndice === 1) {
        Indice.textContent = "💡 Indice : les nombres pairs sont divisible par 2";
        }

        else if (niveauIndice === 2) {
        Indice.textContent = "💡 Indice : nombre % 2 === 0";
        }

        else if (niveauIndice === 3) {
        Indice.textContent = '💡 Exemple : **const nombre = 7 if (nombre % 2 === 0){console.log("pairs");}else{console.log("impairs")**';
        }
});
const zone = document.getElementById("code");
const btnExecuter = document.querySelector(".Executer")
const consoleZone = document.getElementById("console");
    btnExecuter.addEventListener("click", function () {
        consoleZone.textContent = "";

const ancienneConsoleLog = console.log;
        console.log = function (message){
            consoleZone.textContent += message +"\n";
        };
        eval(zone.value);
        console.log = ancienneConsoleLog 
    });
});



btnTableau.addEventListener("click", function(){
    titre.textContent = "Exercice sur les Tableaux"
    exercice.innerHTML = `
        <h3>Exercices — Les Tableaux</h3>
        <p>Calcule et affiche la moyenne du tableau : [12, 15, 8, 17, 10] </p>
        <div id="Indice"></div>
        <p>Ecris ton code JavaScript :</p>
        <textarea id="code"></textarea>
        <br><br>
        <button class="Executer">Executer</button>
        <button class="Indice">💡Indice</button>
        <h3>CONSOLE :</h3>
        <div class="console-window">
        <div class="console-bar">
        <span>Terminal</span>
        <div class="console-buttons">
            <span>−</span>
            <span>□</span>
            <span>×</span>
        </div>
        </div>
        <div id="console"></div>

</div>`;
const btnIndice = document.querySelector(".Indice");
const Indice = document.getElementById("Indice");
let niveauIndice = 0;
    btnIndice.addEventListener("click", function() {

        niveauIndice++;

        if (niveauIndice === 1) {
        Indice.textContent = "💡 Indice : Crée une variable **temporaire** pour la somme et une variable **temporaire** pour la moyenne pouvoir afficher le résultat par la suite";
        }

        else if (niveauIndice === 2) {
        Indice.textContent = "💡 Indice : Fais une boucle pour que l'ordinateur regarde toutes les positions du tableau et utilise **length** pour connaître la longueur du tableau";
        }

        else if (niveauIndice === 3) {
        Indice.textContent = '💡 Exemple : **const notes = [12, 15, 8, 17, 10];** **let somme = 0;** **for(let i = 0; i < notes.length; i++)** **{somme += notes[i];}** **const moyenne = somme / notes.length;** **console.log(moyenne);**';
        }
});
const zone = document.getElementById("code");
const btnExecuter = document.querySelector(".Executer")
const consoleZone = document.getElementById("console");
    btnExecuter.addEventListener("click", function () {
        consoleZone.textContent = "";
const ancienneConsoleLog = console.log;
        console.log = function (message){
            consoleZone.textContent += message +"\n";
        };
        eval(zone.value);
        console.log = ancienneConsoleLog 
    });
});



btnObjets.addEventListener("click", function(){
    titre.textContent = "Exercice sur les Objets"
    exercice.innerHTML = `
        <h3>Exercices — Les Objets</h3>
        <p>Un **objet** { } regroupe plusieurs infos liées. On accède à une valeur avec un point : panier[0].nom vaut "Pain".
        Affiche chaque ligne au format "Pain x2 = 2.40 €", puis le total du panier.</p>
        <div id="Indice"></div>
        <p>Ecris ton code JavaScript :</p>
        <textarea id="code"></textarea>
        <br><br>
        <button class="Executer">Executer</button>
        <button class="Indice">💡Indice</button>
        <h3>CONSOLE :</h3>
        <div class="console-window">
        <div class="console-bar">
        <span>Terminal</span>
        <div class="console-buttons">
            <span>−</span>
            <span>□</span>
            <span>×</span>
        </div>
        </div>
        <div id="console"></div>

</div>`;
const btnIndice = document.querySelector(".Indice");
const Indice = document.getElementById("Indice");
let niveauIndice = 0;
    btnIndice.addEventListener("click", function() {

        niveauIndice++;

        if (niveauIndice === 1) {
        Indice.textContent = "💡 Indice : Faire une variable **let** pour le total";
        }

        else if (niveauIndice === 2) {
        Indice.textContent = "💡 Indice : Faire une boucle avec panier.length";
        }

        else if (niveauIndice === 3) {
        Indice.textContent = '💡 Exemple : **let total = 0**, puis pour chaque article calcule le sous-total, ajoute-le à total et affiche le résultat.';
        }
});
const zone = document.getElementById("code");
const btnExecuter = document.querySelector(".Executer")
const consoleZone = document.getElementById("console");
    btnExecuter.addEventListener("click", function () {
        consoleZone.textContent = "";
const ancienneConsoleLog = console.log;
        console.log = function (message){
            consoleZone.textContent += message +"\n";
        };
        eval(zone.value);
        console.log = ancienneConsoleLog 
    });
});