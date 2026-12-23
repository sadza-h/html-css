//1
function pozdrav() {
    var ime = document.getElementById("ime").value;
    document.getElementById("poruka").innerText = "Zdravo, " + ime + "!";
}

//2
function izracunaj() {
    var broj1 = parseFloat(document.getElementById("broj1").value);
    var broj2 = parseFloat(document.getElementById("broj2").value);

    var zbir = broj1 + broj2;
    var razlika = broj1 - broj2;

    document.getElementById("zbir").innerHTML = "Zbir: " + zbir;
    document.getElementById("razlika").innerHTML = "Razlika: " + razlika;
}

//3
function prikaziTekst() {
    document.getElementById("prvi").innerHTML = "<b>Random tekst</b>";
    document.getElementById("drugi").innerText = "<i>Random tekst</i>";
}

//4

function provjeriLozinku() {
    var lozinka = document.getElementById("lozinka").value;

    if (lozinka.length >= 6 && /[0-9]/.test(lozinka)) {
        document.getElementById("status").innerText = "ispravno";
    } else {
        document.getElementById("status").innerText = "Pogresno";
    }
}

