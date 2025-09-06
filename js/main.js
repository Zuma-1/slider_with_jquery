/// <reference types="../@types/jquery" />






$(".image img").on("click" , function(eventInfo){

let imageSrc = eventInfo.target.getAttribute("src");
$(".mainImage").attr("src" , imageSrc)
});


var iter = 0;
$(".right").on("click" , function(){
iter++;
let imageSrc = $(".image img");
if(iter >= imageSrc.length){
iter=0;
imageSrc = $(".image img")[iter].getAttribute("src");
$(".mainImage").attr("src" , imageSrc);
return;
}else{
console.log(iter);
imageSrc = $(".image img")[iter].getAttribute("src");
$(".mainImage").attr("src" , imageSrc);
}
})



$(".left").on("click" , function(){
--iter;
if(iter <= 0){
iter = 0;
var imageSrc = $(".image img")[0].getAttribute("src");
$(".mainImage").attr("src" , imageSrc);
console.log("zeroo");
}else{
imageSrc = $(".image img")[iter].getAttribute("src");
$(".mainImage").attr("src" , imageSrc);
}







})







