let result = document.getElementById("result");
let input = document.getElementById("input");

let allMatches = [];

input.addEventListener("input", searchMatches);

async function loadMatches() {
    try {
        result.innerHTML = "";

        let matchesUrl = "https://livecricscoreappbackend.onrender.com/matches";

        let matchesResponse = await fetch(matchesUrl);
        let matchesData = await matchesResponse.json();

        allMatches = matchesData.data;

        displayMatches(allMatches);

    } catch {
        result.innerHTML = "Failed to load matches";
    }
}

function displayMatches(matches) {

    result.innerHTML = "";

    if(matches.length === 0) {
        result.innerHTML = "No matches found";
        return;
    }

    matches.forEach(function(match) {

        result.innerHTML += `
        
            <div class="match-card" onclick="showMatch('${match.id}')">
                ${match.name}
            </div>
        
        `;
    });
}

function searchMatches() {

    let searchText = input.value.toLowerCase();

    let filteredMatches = allMatches.filter(function(match) {

        return match.name.toLowerCase().includes(searchText);

    });

    displayMatches(filteredMatches);
}

async function showMatch(id) {
    try {
        let scoreUrl = `https://livecricscoreappbackend.onrender.com/score?id=${id}`;

        let scoreResponse = await fetch(scoreUrl);
        let scoreData = await scoreResponse.json();
        console.log(scoreData);

        scoreText = "";
        scoreText1 = "";

        if(scoreData.data.score.length > 0) {
            scoreText = `${scoreData.data.score[0].r}/${scoreData.data.score[0].w} ${scoreData.data.score[0].o} overs`;
        } else {
            scoreText = "Score Unavilable";
        }

        if(scoreData.data.score.length > 1) {
            scoreText1 = `${scoreData.data.score[1].r}/${scoreData.data.score[1].w} ${scoreData.data.score[1].o} overs`;
        } else {
            scoreText1 = "Score Unavailable";
        }

        result.innerHTML = `

<div class="details-card">

    <button class="back-btn" onclick="displayMatches(allMatches)">
        ← Back
    </button>

    <h2>${scoreData.data.name}</h2>

    <div class="team-logos">

        <img src="${scoreData.data.teamInfo[0].img}" class="logo">

        <h2>VS</h2>

        <img src="${scoreData.data.teamInfo[1].img}" class="logo">

    </div>

    <p class="status">
        ${scoreData.data.status}
    </p>

    <br>

    <p>
        <strong>${scoreData.data.score[0].inning}: </strong>
        ${scoreText}
    </p>

    <p>
        <strong>
        ${scoreData.data.score.length > 1
        ? scoreData.data.score[1].inning
        : "Second Innings"}
        :
        </strong>

        ${scoreText1}
    </p>

    <p>
        <strong>Toss:</strong>

        ${scoreData.data.tossWinner}
        chose to
        ${scoreData.data.tossChoice}
    </p>

    <p>
        <strong>Venue:</strong>

        ${scoreData.data.venue}
    </p>

</div>

`;

        // result.innerHTML = `<strong>Match: </strong>${scoreData.data.name} <br>
        //                     <img src="${scoreData.data.teamInfo[0].img}" class="logo"> VS
        //                     <img src="${scoreData.data.teamInfo[1].img}" class="logo"> <br>
        //                     <strong>Status: </strong>${scoreData.data.status} <br>
        //                     <strong>${scoreData.data.score[0].inning}: </strong>${scoreText} <br>
        //                     <strong>${scoreData.data.score[1].inning}: </strong>${scoreText1} <br>
        //                     <strong>Toss: </strong>${scoreData.data.tossWinner} choose to ${scoreData.data.tossChoice} <br>
        //                     <strong>Venue: </strong>${scoreData.data.venue}`;

    } catch {
        result.innerHTML = "Failed to load score";
    }
}

loadMatches();