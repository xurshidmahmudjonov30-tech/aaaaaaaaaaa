let s1n = prompt("Birinchi sonni kiriting:")
let chus = prompt("Tanlang: \n 1)+ \n 2)/ \n 3)* \n 4)-")
let s2n = prompt("Ikkinchi sonni kiriting:")
let div1 = document.getElementById("div1")
let div2 = document.getElementById("div2")
let div3 = document.getElementById("div3")
let div4 = document.getElementById("div4")
let div5 = document.getElementById("div5")


  if (chus === "1") {
        div1.textContent = s1n;
        div2.textContent = "+";
        div3.textContent = s2n
    }
    else if (chus === "2") {
        div1.textContent = s1n;
        div2.textContent = "/";
        div3.textContent = s2n
    }
    else if (chus === "3") {
        div1.textContent = s1n;
        div2.textContent = "*";
        div3.textContent = s2n
    }
    else if (chus === "4") {
        div1.textContent = s1n;
        div2.textContent = "-";
        div3.textContent = s2n
    }
    else {
        alert("Noto'g'ri ma'lumot kiritildi!")
    }

function btn() {
    if (chus === "1") {
      div5.textContent = "Natija: " + (Number(s1n)+ Number(s2n)) 
    }
    else if (chus === "2") {
        div5.textContent = "Natija: " +  (Number(s1n) / Number(s2n)) 
    }
    else if (chus === "3") {
        div5.textContent = "Natija: " +  (Number(s1n) * Number(s2n)) 
    }
    else {
        div5.textContent = "Natija: " +  (Number(s1n) - Number(s2n)) 
    }
}
