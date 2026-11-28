function annee() {
  d = new Date();
  datenais = new Date("2007-08-18");
  a2 = datenais.getFullYear();
  a = d.getFullYear();
  age = a - a2;
  if (d.getMonth() < datenais.getMonth()) {
    age = age - 1;
  }
  if (d.getMonth() == datenais.getMonth()) {
    if (d.getDate() < datenais.getDate()) {
      age = age - 1;
    }
  }
  document.getElementById("annee").innerHTML = a;
  document.getElementById("age").innerHTML = age;
}
function img1() {
  document.getElementById("ava1").src = "img2.png";
}
function img2() {
  document.getElementById("ava1").src = "img.png";
}
function valide(){
  nom=document.getElementById("n").value
  if(nom==""){
    document.getElementById("sp1").innerHTML="Saisir le nom "
    document.getElementById("sp1").style.color="red"
    return false
  }
  else{
    document.getElementById("sp1").innerHTML=""
  }
  prenom=document.getElementById("pn").value
  if(prenom==""){
    document.getElementById("sp2").innerHTML="Saisir le prénom "
    document.getElementById("sp2").style.color="red"
    return false
  }
  else{
    document.getElementById("sp2").innerHTML=""
  }
  email=document.getElementById("em").value
  
  p=email.indexOf("@")
  p2=email.indexOf(".")
  if(email==""||p2<p){
    document.getElementById("sp3").innerHTML="Saisir l'email "
    document.getElementById("sp3").style.color="red"
    return false
  }
  else{
    document.getElementById("sp3").innerHTML=""
  }
  objet=document.getElementById("ob").selectedIndex
  if(objet==0){
     document.getElementById("sp4").innerHTML="choisir l'objet "
    document.getElementById("sp4").style.color="red"
    return false
  }
  else{
    document.getElementById("sp4").innerHTML=""
  }
  message=document.getElementById("mg").value
  if(message.length<20){
    document.getElementById("sp5").innerHTML="Saisir le message "
    document.getElementById("sp5").style.color="red"
    return false
  }
  else{
    document.getElementById("sp5").innerHTML=""
  }
}
