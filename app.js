let current = null;

const list = document.getElementById("list");
const ayahs = document.getElementById("ayahs");
const title = document.getElementById("title");
const search = document.getElementById("search");

function render(data=quran){

list.innerHTML="";

data.forEach(s=>{

let div=document.createElement("div");
div.className="surah";
div.innerText=s.name;

div.onclick=()=>open(s);

list.appendChild(div);

});

}

function open(surah){

current = surah;

title.innerText = surah.name;

ayahs.innerHTML="";

surah.ayahs.forEach((a,i)=>{

let d=document.createElement("div");

d.className="ayah";
d.id="a"+i;
d.innerText=a;

ayahs.appendChild(d);

});

localStorage.setItem("last", surah.name);

document.getElementById("play").onclick = () => {
playSurah(surah.id);
};

playerSync(surah);

}

function playerSync(surah){

player.ontimeupdate = ()=>{

let step = player.duration / surah.ayahs.length;

let index = Math.floor(player.currentTime / step);

document.querySelectorAll(".ayah")
.forEach(a=>a.classList.remove("active"));

let el = document.getElementById("a"+index);

if(el){
el.classList.add("active");
el.scrollIntoView({behavior:"smooth",block:"center"});
}

};

}

search.addEventListener("input",()=>{

let v = search.value;

render(quran.filter(s=>s.name.includes(v)));

});

document.getElementById("dark").onclick=()=>{

document.body.classList.toggle("dark");

};

render();