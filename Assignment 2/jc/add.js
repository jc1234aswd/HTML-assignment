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

/*form processor*/
function addOpening(event)
{
    event.preventDefault();


    let name = document.getElementById("openingName").value;

    let moves = document.getElementById("openingMoves").value;

    let explanation = document.getElementById("openingExplanation").value;



    let table = document.getElementById("openingTable");


    let row = table.insertRow();


    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);



    cell1.innerHTML = name;
    cell2.innerHTML = moves;
    cell3.innerHTML = explanation;



    document.getElementById("openingName").value = "";
    document.getElementById("openingMoves").value = "";
    document.getElementById("openingExplanation").value = "";
}
