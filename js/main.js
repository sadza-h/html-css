document.write("Hello, World!");

function firstFunc(){
    var title = "My First Function";
    console.log(title);
}

firstFunc();

function prosjek(broj1, broj2, broj3, broj4, broj5){
    return (broj1 + broj2 + broj3 + broj4 + broj5) / 5;
}

console.log(prosjek(5, 10, 15, 20, 25));



function prolaz(bodovi){
    return bodovi >= 50;
}

console.log(prolaz(75));



function odlican(bodovi){
    return bodovi >=80 && bodovi <= 100;

}

console.log(odlican(85));

function izvjestaj(ime, broj1, broj2, broj3, broj4, broj5){
    var prosjekBodova = prosjek(broj1, broj2, broj3, broj4, broj5) / 5;
    console.log("Ucenik " + ime + " ima prosjek bodova: " + prosjekBodova);
}

console.log(izvjestaj("Marko", 70, 80, 90, 60, 75));