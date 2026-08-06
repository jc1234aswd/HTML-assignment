function removeAds()
{
    document.getElementById("adScreen").style.display = "none";

}


function continueAds()
{
    document.getElementById("adScreen").style.display = "none";
}

setInterval(function(){

    document.getElementById("adScreen").style.display = "flex";

},600000);
