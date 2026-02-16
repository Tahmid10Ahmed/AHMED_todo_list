let totali = 0;
let completate = 0;
let dacomp = 0;
let tutteAttivita = [];
let ultimaRimossa = null;


function aggiungiVoce() {
    var input = document.getElementById("todoInput");
    var lista = document.getElementById("listaTodo");
    var data = document.getElementById("todoData").value;
    let k = 5;

    var testo = input.value;

    if (testo == "") {
        alert("Scrivi qualcosa!");
        return;
    }
    if (testo.length < 3) {
        Swal.fire({
            icon: 'error',
            title: 'Errore',
            text: 'La lunghezza deve essere almeno 3 caratteri'
        });
        return;
    } else if (testo.length > 30) {
        Swal.fire({
            icon: 'error',
            title: 'Errore',
            text: 'La lunghezza massima è 30 caratteri'
        });
        return;
    }

    var voceDiv = document.createElement("div");
    voceDiv.classList.add("non-completata");
    voceDiv.innerHTML = testo + " Scadenza: " + data;

    totali++;
    dacomp++;
    document.getElementById("totale").textContent = "Totale attività: " + totali;
    document.getElementById("nonCompletate").textContent = "Da completare: " + dacomp;

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    voceDiv.appendChild(checkbox);

    lista.appendChild(voceDiv);
    input.value = "";

    tutteAttivita.push(voceDiv);

    checkbox.onclick = function () {
        if (checkbox.checked) {

            Swal.fire({
                title: 'Sei sicuro?',
                text: 'Questa attività verrà eliminata tra 5 secondi',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonText: 'OK',
                cancelButtonText: 'Annulla'
            }).then((result) => {
                if (result.isConfirmed) {
                    voceDiv.classList.remove("non-completata");
                    voceDiv.classList.add("completata");

                    completate++;
                    dacomp--;
                    document.getElementById("completate").textContent = "Completate: " + completate;
                    document.getElementById("totale").textContent = "Totale attività: " + totali;
                    document.getElementById("nonCompletate").textContent = "Da completare: " + dacomp;

                    let intervallo = setInterval(function () {
                        document.getElementById("messaggio").textContent = k;
                        k--;
                        if (k < 0) {
                            clearInterval(intervallo);
                            voceDiv.style.display = "none";
                            ultimaRimossa = voceDiv;

                            document.getElementById("messaggio").textContent = "";

                            document.getElementById("totale").textContent = "Totale attività: " + totali;
                            document.getElementById("completate").textContent = "Completate: " + completate;
                            document.getElementById("nonCompletate").textContent = "Da completare: " + dacomp;

                            if (dacomp == 0) {
                                Swal.fire({
                                    title: 'Complimenti!',
                                    text: 'Nessuna attività, goditi la pace',
                                    icon: 'success',
                                    confirmButtonText: 'OK'
                                });
                            }
                        }
                    }, 1000);

                } else {
                    checkbox.checked = false;
                }
            });
        }
    };
}

function mostraTutte() {
    tutteAttivita.forEach(v => v.style.display = "block");
}

function mostraCompletate() {
    tutteAttivita.forEach(v => {
        if (v.classList.contains("completata"))
            v.style.display = "block";
        else
            v.style.display = "none";
    });
}

function mostraNonCompletate() {
    tutteAttivita.forEach(v => {
        if (v.classList.contains("non-completata"))
            v.style.display = "block";
        else
            v.style.display = "none";
    });
}
function ordinaInserimento() {
    let lista = document.getElementById("listaTodo");
    for (let i = 0; i < tutteAttivita.length; i++) {
        lista.appendChild(tutteAttivita[i]);
    }
}

function ordinaData() {
    let lista = document.getElementById("listaTodo");
    let copie = tutteAttivita.slice();
    copie.sort(function(a, b){
        return new Date(a.getAttribute("data-scadenza")) - new Date(b.getAttribute("data-scadenza"));
    });
    for (let i = 0; i < copie.length; i++) {
        lista.appendChild(copie[i]);
    }
}
function ripristinaUltima() {
    if (ultimaRimossa) {
        ultimaRimossa.style.display = "block";
        if (ultimaRimossa.classList.contains("completata")) {
            dacomp++;
            completate--;
            ultimaRimossa.classList.remove("completata");
            ultimaRimossa.classList.add("non-completata");
        } else {
            dacomp++;
        }
        document.getElementById("totale").textContent = "Totale attività: " + totali;
        document.getElementById("completate").textContent = "Completate: " + completate;
        document.getElementById("nonCompletate").textContent = "Da completare: " + dacomp;
        ultimaRimossa = null;
    }
}

