const sections =
document.querySelectorAll("section");

function showSection(id){

sections.forEach(section=>{
section.style.display="none";
});

document.getElementById(id)
.style.display="block";
}

window.addEventListener("hashchange",()=>{

const page=
location.hash.replace("#","")
|| "home";

showSection(page);

});

showSection("home");