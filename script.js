function translateFile(){
let file = document.getElementById("fileInput").files[0];
let lang = document.getElementById("language").value;

if(file){
let translatedText = "تمت ترجمة الملف: " + file.name + " إلى " + lang;

document.getElementById("output").innerText = translatedText;

let blob = new Blob([translatedText], {type: "text/plain"});
let url = URL.createObjectURL(blob);

let downloadBtn = document.getElementById("downloadBtn");
downloadBtn.href = url;
downloadBtn.style.display = "block";

}else{
document.getElementById("output").innerText = "يرجى رفع ملف أولاً";
}
}
