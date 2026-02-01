// CHARGER STOCK
let stock = JSON.parse(localStorage.getItem("stockCRSA")) || [];
let role = "";

// SAUVEGARDE
function sauvegarder() {
  localStorage.setItem("stockCRSA", JSON.stringify(stock));
}

// LOGIN
function connexion() {
  if (user.value == "enseignant" && pass.value == "1234") {
    role = "enseignant";
    login.style.display = "none";
    app.style.display = "block";
    afficher();
  }
  else if (user.value == "etudiant" && pass.value == "1234") {
    role = "etudiant";
    login.style.display = "none";
    app.style.display = "block";
    afficher();
    alert("Mode étudiant");
  }
  else {
    msg.innerHTML = "❌ Mauvais identifiant";
  }
}

// MENU
function showPage(page) {
  document.getElementById("menu").style.display = "none";
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById(page).style.display = "block";
}

function retourMenu() {
  document.querySelectorAll(".page").forEach(p => p.style.display = "none");
  document.getElementById("menu").style.display = "block";
}

// AJOUT PRODUIT
function ajouter() {
  stock.push({
    nom: nom.value,
    qte: parseInt(qte.value),
    emp: emp.value,
    min: parseInt(min.value),
    alerte: parseInt(alerte.value)
  });
  sauvegarder();
  afficher();
  alert("Produit ajouté");
}

// AFFICHER STOCK MODIFIABLE
function afficher() {
  tableau.innerHTML = "";
  let r = recherche ? recherche.value.toLowerCase() : "";

  stock.forEach((p, i) => {
    if (!r || p.nom.toLowerCase().includes(r)) {

      let couleur = "";
      if (p.qte <= p.min) couleur = "style='background:#ffcccc'";
      else if (p.qte <= p.alerte) couleur = "style='background:#fff3cd'";

      tableau.innerHTML += `
      <tr ${couleur}>
        <td><input value="${p.nom}" onchange="stock[${i}].nom=this.value; sauvegarder()"></td>
        <td><input type="number" value="${p.qte}" onchange="stock[${i}].qte=parseInt(this.value); sauvegarder()"></td>
        <td><input value="${p.emp}" onchange="stock[${i}].emp=this.value; sauvegarder()"></td>
        <td><input type="number" value="${p.min}" onchange="stock[${i}].min=parseInt(this.value); sauvegarder()"></td>
        <td><input type="number" value="${p.alerte}" onchange="stock[${i}].alerte=parseInt(this.value); sauvegarder()"></td>
        <td><button onclick="supprimer(${i})">❌</button></td>
      </tr>`;
    }
  });

  afficherKanban();

}

// SUPPRIMER
function supprimer(i) {
  if (!confirm("Supprimer ce produit ?")) return;
  stock.splice(i, 1);
  sauvegarder();
  afficher();
}

// ENTREE SORTIE
function mouvement() {
  let p = stock.find(x => x.nom == prodMove.value);
  if (!p) return alert("Produit introuvable");

  let q = parseInt(qteMove.value);
  if (typeMove.value == "Entrée") p.qte += q;
  else p.qte -= q;

  sauvegarder();
  afficher();
  alert("Mouvement enregistré");
}

// IMPORT EXCEL
function importExcelCRSA(input) {
  let file = input.files[0];
  let reader = new FileReader();

  reader.onload = function(e) {
    let data = new Uint8Array(e.target.result);
    let wb = XLSX.read(data, { type: "array" });

    wb.SheetNames.forEach(sheet => {
      let rows = XLSX.utils.sheet_to_json(wb.Sheets[sheet]);
      rows.forEach(r => {
        if (r.Nom) {
          stock.push({
            nom: r.Nom,
            qte: 0,
            emp: sheet + " - Étage " + r.Etages,
            min: 0,
            alerte: 0
          });
        }
      });
    });

    sauvegarder();
    afficher();
    alert("Import terminé !");
  };

  reader.readAsArrayBuffer(file);
  
}
function afficherKanban() {
  kanbanRouge.innerHTML = "";
  kanbanOrange.innerHTML = "";
  kanbanVert.innerHTML = "";

  stock.forEach(p => {
    let txt = p.nom + " (" + p.qte + ") - " + p.emp;

    if (p.qte <= p.min) {
      kanbanRouge.innerHTML += "<div>" + txt + "</div>";
    }
    else if (p.qte <= p.alerte) {
      kanbanOrange.innerHTML += "<div>" + txt + "</div>";
    }
    else {
      kanbanVert.innerHTML += "<div>" + txt + "</div>";
    }
  });
}
