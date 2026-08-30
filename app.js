const appContent = document.getElementById("app-content")

//auftrag erstellen inputs
const name = document.getElementById("name-input");
const adress = document.getElementById("adress_input");
const content = document.getElementById("info-input");

//aufträge anzeigen
const button = document.getElementById("hinzufuegen");
const overview = document.getElementById("Uebersicht");

//löschfunktion
const bestaetigung = document.getElementById("deleteModal")
const confirmButton = document.getElementById("confirmDelete");
const cancelButton = document.getElementById("cancelDelete");

//bearbeitungsfunktion
const bearbeitung = document.getElementById("Nachbearbeitung")
const name_change = document.getElementById("name-change");
const adress_change = document.getElementById("adress_change");
const content_change = document.getElementById("info-change");
const edit_button = document.getElementById("edit");
const return_button = document.getElementById("return")

//Username
const nameModal = document.getElementById("nameModal");
const nameEingabe = document.getElementById("name-eingabe");
const nameBestaetigen = document.getElementById("name-bestaetigen");

//Seitenwechsel
const navbar = document.getElementById("Seitenwechsel")
const menuToggle = document.getElementById("menu-toggle")
const seite1 = document.getElementById("auftragserstellung")
const seite2 = document.getElementById("geschirrseite")
const start  = document.getElementById("Startseite")

//Geschirrbestellung
const geschirr = document.getElementById("Geschirrbestellung")
const add = document.getElementById("add")
const erstellung = document.getElementById("erstellung_geschirr")
const create = document.getElementById("create_bestellung")
const stop_bestellung = document.getElementById("stop_bestellung")

//Geschirrbestellung input
const date_bestellung = document.getElementById("date-bestellung")
const name_bestellung = document.getElementById("name-bestellung")
const wasserglas = document.getElementById("wasserglas")
const weinglas = document.getElementById("weinglas")
const suppenloeffel = document.getElementById("suppenloeffel")
const suppenteller = document.getElementById("suppenteller")
const kleineTeller = document.getElementById("kleineTeller")
const großeTeller = document.getElementById("großeTeller")
const messer = document.getElementById("messer")
const gabeln = document.getElementById("gabeln")
const kleinegabel = document.getElementById("klGabel")
const kleineloeffel = document.getElementById("klLoeffel")
const kaffeetasse = document.getElementById("kaffeetasse")

//Geschirrbestellung übersicht
const overview2 = document.getElementById("Bestellungsübersicht")


//Löschfunktion bestellung 
const bestaetigung_2 = document.getElementById("deleteBestellung")
const confirmButton_2 = document.getElementById("confirmDeleteBestellung")
const cancelButton_2 = document.getElementById("cancelDeleteBestellung");

//Einsicht in Bestellungen
const einsicht = document.getElementById("Anzeige_Bestellung")

let filter = "alle"
let loeschID = null;
let bearbeitugsID = null;
let geraetename = localStorage.getItem("geraetename")



if (!geraetename) {
    nameModal.style.display = "flex";   // Modal zeigen, WARTET auf echten Klick vom Nutzer
}

nameBestaetigen.addEventListener("click", function(){
    geraetename = nameEingabe.value;
    localStorage.setItem("geraetename", geraetename);
    nameModal.style.display = "none";
    
});

seite_wechseln("start")


menuToggle.addEventListener("click", function(){
    navbar.classList.toggle("offen");
    appContent.classList.toggle("verschoben")
});

seite1.addEventListener("click", function(){
    navbar.classList.toggle("offen")
    appContent.classList.toggle("verschoben")
    seite_wechseln("start")

})
seite2.addEventListener("click", function(){
    navbar.classList.toggle("offen")
    appContent.classList.remove("verschoben")
    seite_wechseln("geschirr")

})

add.addEventListener("click", function(){
    seite_wechseln("erstellung")

})

const all = document.createElement("button")
all.textContent = "Alle"
all.addEventListener("click", function(){
        filter = "alle"
        render_list()
})
const undone = document.createElement("button")
undone.textContent = "OFFENE"
undone.addEventListener("click", function(){
    filter = "OFFEN"
    render_list()
})
const done_ = document.createElement("button")
done_.textContent = "ERLEDIGTE"
done_.addEventListener("click", function(){
    filter = "ERLEDIGT"
    render_list()

})
const categories = document.createElement("div")
categories.append(all, undone, done_)
categories.classList.add("change_btn")
overview.parentNode.insertBefore(categories, overview)




confirmButton.addEventListener("click", function(){
        auftrag_loeschen(loeschID);
        bestaetigung.style.display = "none"
    })

cancelButton.addEventListener("click", function(){
        bestaetigung.style.display = "none"  
    })

edit_button.addEventListener("click", function(){
    auftrag_aktualisieren(bearbeitugsID, {name: name_change.value, adresse: adress_change.value, content: content_change.value })

    bearbeitung.style.display = "none"; 
})

return_button.addEventListener("click", function(){
    bearbeitung.style.display = "none";

})

confirmButton_2.addEventListener("click", function(){
        bestellung_loeschen(loeschID);
        bestaetigung_2.style.display = "none"
    })

cancelButton_2.addEventListener("click", function(){
        bestaetigung_2.style.display = "none"  
    })


function render_list(){
    overview.innerHTML = ""
    if (window.auftraege.length > 0){
        categories.style.display = "flex";    
    } else {
        categories.style.display = "none";     
        }
        
    all.classList.remove("aktiv");
    undone.classList.remove("aktiv");
    done_.classList.remove("aktiv")

    if (filter === "alle"){
        all.classList.add("aktiv");
    } else if (filter === "OFFEN"){
        undone.classList.add("aktiv");
    } else if (filter === "ERLEDIGT"){
        done_.classList.add("aktiv");
    }
    let anzuzeigen = window.auftraege

    if (filter === "OFFEN"){
        anzuzeigen = window.auftraege.filter(function(a){return !a.erledigt})
 
    } else if (filter === "ERLEDIGT") {
        anzuzeigen = window.auftraege.filter(function(a){return a.erledigt})
    } 

    for (const auftrag of anzuzeigen){
        const li = document.createElement("li")
        const done = document.createElement("button")
        const remove = document.createElement("button")
        const bearbeitet = document.createElement("button")
        const edit = document.createElement("button")
        const buttons =  document.createElement("div")
        const titel = document.createElement("div")

        li.classList.add("liste")
        buttons.classList.add("change_btn")
        titel.classList.add("auftrag-titel");
        titel.textContent = auftrag.name + " - " + auftrag.adresse + " - " + auftrag.content;
        li.appendChild(titel);

        const feat = document.createElement("div")
        feat.classList.add("auftrag-meta")

        if (auftrag.erledigt && auftrag.erledigt_von){
            feat.textContent = "✓ wurde von " + auftrag.erledigt_von + " erledigt . " + zeitUmrechner(auftrag.erledigt_am);
        } else if (auftrag.bearbeitet && auftrag.bearbeitet_von){
            feat.textContent = "⚙ wird von  " + auftrag.bearbeitet_von + " bearbeitet . " + zeitUmrechner(auftrag.bearbeitet_am);
        } else if (auftrag.erstellt_am){
            feat.textContent = "erstellt: " + zeitUmrechner(auftrag.erstellt_am);
        }

        li.appendChild(feat)


        bearbeitet.textContent = "IN BEARBEITUNG"
        bearbeitet.addEventListener("click", function(){
            auftrag_aktualisieren(auftrag.firestoreId, {bearbeitet: true, erledigt: false, bearbeitet_von: geraetename});
        })    
        buttons.appendChild(bearbeitet)

        done.textContent = "✓"; 
        done.addEventListener("click", function(){
            auftrag_aktualisieren(auftrag.firestoreId, {erledigt: true, bearbeitet: false, erledigt_von: geraetename});
        })
        buttons.appendChild(done)

        
        remove.textContent = "🗑️"  
        remove.addEventListener("click", function(){
            bestaetigung.style.display = "flex"

            loeschID = auftrag.firestoreId
        })    
        buttons.appendChild(remove)   


        edit.textContent = "✏️";
        edit.addEventListener("click", function(){
            bearbeitugsID = auftrag.firestoreId
            bearbeitung.style.display = "flex";
            name_change.value = auftrag.name 
            adress_change.value = auftrag.adresse
            content_change.value = auftrag.content
            
        })
        buttons.appendChild(edit)
  
   
        if (auftrag.erledigt && !auftrag.bearbeitet){
            li.classList.add("erledigt")

        }  else if (auftrag.bearbeitet && !auftrag.erledigt){
            li.classList.add("bearbeitung")

        } else if (!auftrag.erledigt && !auftrag.bearbeitet){
            li.classList.add("undone")
        }

        li.appendChild(buttons)
        overview.appendChild(li)
        
    }

}


function render_bestellung(){
    overview2.innerHTML = "" 

    for (const bestellung of window.bestellungen){
        const li = document.createElement("li")
        const anzeigen = document.createElement("button")
        const anzeige = document.createElement("div")
        const löschen = document.createElement("button")
        const knöpfe = document.createElement("div")

        li.textContent = bestellung.name + " - " + bestellung.date

        if (alleProdukteGesammelt(bestellung)){
            li.classList.add("erledigt");   // deine bestehende grüne Klasse!
            const doneby = document.createElement("span")
            doneby.textContent  = "✓ wurde von " + geraetename + " erledigt"   
            doneby.classList.add("auftrag-meta") 
            li.appendChild(doneby)
        }   else if (!alleProdukteGesammelt(bestellung)){
            li.classList.add("undone")
        }

        li.classList.add("liste") 
        li.style.marginTop = "10px"

        knöpfe.style.display = "flex"
        knöpfe.style.flexDirection = "row"
        knöpfe.style.gap = "8px"  
        knöpfe.classList.add("bestellung_btn")

        
        anzeige.appendChild(li)
        
        anzeigen.textContent = "Anzeigen"
        anzeigen.classList.add("bestellung_btn")
        anzeigen.addEventListener("click", function(){
            console.log(einsicht);
            seite_wechseln("einsicht")
            einsicht.innerHTML = "";

            const bestellnummer = document.createElement("h2")
            bestellnummer.textContent = bestellung.name + " | " + bestellung.date

            const liste_bestellung = document.createElement("ul");
            liste_bestellung.style.listStyle = "none"
            liste_bestellung.style.padding = "0";   // ← NEU
            liste_bestellung.style.margin = "0";     // ← NEU, zur Sicherheit
            

            const back = document.createElement("button")

            for (const [produkt, anzahl] of Object.entries(bestellung.bestellungen)){
                const eintrag = document.createElement("li");
                const gesammelt = document.createElement("button")
                gesammelt.style.height = "45px"
                gesammelt.textContent = "✓"

                const fail = document.createElement("button")
                fail.textContent = "✗"
                fail.style.height = "45px"

                const text = document.createElement("span");   // ✅ NEU: eigenes Element für den Text
                text.textContent = produkt + ": " + anzahl;
                eintrag.appendChild(text);

                eintrag.appendChild(gesammelt)

                eintrag.classList.add("liste")
                if (bestellung.gesammelt?.[produkt]){
                    eintrag.classList.add("erledigt")
                    eintrag.replaceChild(fail, gesammelt)
                    
                } 
                eintrag.style.listStyle = "none"
                gesammelt.addEventListener("click", function(){
                    bestellung_aktualisieren(bestellung.firestoreId, {["gesammelt." + produkt]: true})
                    eintrag.replaceChild(fail, gesammelt)
                    eintrag.classList.add("erledigt")
                     })
                fail.addEventListener("click", function(){
                    eintrag.classList.remove("erledigt")
                    eintrag.replaceChild(gesammelt, fail)
                    bestellung_aktualisieren(bestellung.firestoreId, {["gesammelt." + produkt]: false})
                    })
                


               

                
                liste_bestellung.appendChild(eintrag);

            }





            back.textContent = "Zurück"
            back.id = "backbutton"
            back.addEventListener("click", function(){
                seite_wechseln("geschirr")
            })
            

            einsicht.appendChild(bestellnummer)
            einsicht.appendChild(liste_bestellung)
            einsicht.appendChild(back)
        })
        knöpfe.appendChild(anzeigen)

        löschen.textContent = "Löschen"
        löschen.classList.add("bestellung_btn")
        löschen.addEventListener("click", function(){
            bestaetigung_2.style.display = "flex"

            loeschID = bestellung.firestoreId
        })

       
        knöpfe.appendChild(löschen)
        li.appendChild(knöpfe)
        overview2.appendChild(li)

    }

}


window.render_bestellung = render_bestellung;
window.render_list = render_list;

function zeitUmrechner(zeit){
    const javazeit = zeit.toDate()

    return javazeit.toLocaleTimeString("de-DE", {hour: "2-digit", minute: "2-digit"});
}


function seite_wechseln(ziel){
    if  (ziel === "start"){
        start.style.display = "block"
        geschirr.style.display = "none"
        erstellung.style.display = "none"
        einsicht.style.display = "none"
        seite1.classList.add("aktiviert")
        seite2.classList.remove("aktiviert")

    } else if (ziel === "geschirr"){
        start.style.display = "none"
        geschirr.style.display = "block"
        erstellung.style.display = "none"
        einsicht.style.display = "none"
        seite1.classList.remove("aktiviert")
        seite2.classList.add("aktiviert")
    } else if (ziel === "erstellung"){
        start.style.display = "none"
        erstellung.style.display = "block"
        geschirr.style.display = "none"
        einsicht.style.display = "none"
    } else if (ziel === "einsicht"){
        start.style.display = "none"
        erstellung.style.display = "none"
        geschirr.style.display = "none"
        einsicht.style.display = "block"
    }

}

function alleProdukteGesammelt(bestellung){
    const produkte = Object.keys(bestellung.bestellungen);
    return produkte.every(function(produkt){
        return bestellung.gesammelt && bestellung.gesammelt[produkt] === true;
    });
}




button.addEventListener("click", function(){

    const name_text = name.value;
    const adress_text = adress.value;
    const content_text = content.value;

    const data = [name_text, adress_text, content_text];

    for (const item of data){
        if (item === ""){
            console.log("Not all slots were filled");
            return;  
        }  
    }

    auftrag_hinzufuegen(name_text, adress_text, content_text)


    name.value = "";
    adress.value = "";
    content.value = "";
});


create.addEventListener("click", function(){

    const date_text = date_bestellung.value;
    const name_text_ = name_bestellung.value;

    let bestellungen = {
        wasserglas_anzahl : wasserglas.value,
        weinglas_anzahl : weinglas.value,
        suppenloeffel_anzahl : suppenloeffel.value,
        suppenteller_anzahl : suppenteller.value,
        kleineTeller_anzahl : kleineTeller.value,
        großeTeller_anzahl : großeTeller.value,
        messer_anzahl : messer.value,
        gabeln_anzahl : gabeln.value,
        kleinegabel_anzahl : kleinegabel.value,
        keineloeffel_anzahl : kleineloeffel.value, 
        kaffeetasse_anzahl : kaffeetasse.value
    }

    let real_bestellung = {}
    

    for (const [produkt, anzahl] of Object.entries(bestellungen)){
        if (anzahl !== ""){
            real_bestellung[produkt] = anzahl
        }
    }



    bestellung_hinzufuegen(date_text, name_text_, real_bestellung)

    date_bestellung.value = ""
    name_bestellung.value = ""
    wasserglas.value = ""
    weinglas.value = ""
    suppenloeffel.value = ""
    suppenteller.value = ""
    kleineTeller.value = ""
    großeTeller.value = ""
    messer.value = ""
    gabeln.value = ""
    kleinegabel.value = ""
    kleineloeffel.value = ""
    kaffeetasse.value = ""

    seite_wechseln("geschirr")

})


stop_bestellung.addEventListener("click", function(){
    seite_wechseln("geschirr")

})


if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js")

}