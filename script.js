
// ================================
// REDZONE - GAME DETAILS
// ================================

const games = [

    {
        name: "DIWA Top",
        image: "game1.jpg",
        appLink: "https://diwatopshare.info?pid=375429306&channel=2010002&pkg=com.diwatopwhl.app"
    },

    {
        name: "Goods slot",
        image: "game2.jpg",
        appLink: "https://5sharegoodslots.vip?pid=519007518&channel=2080001&pkg=com.goodslots.h5"
    },

    {
        name: "DIWA 777",
        image: "game3.jpg",
        appLink: "https://sharediwa7772.top?pid=324604472&channel=2010002&pkg=com.diwa777wh.com"
    },

    {
        name: "DIWA king",
        image: "game4.jpg",
        appLink: "https://diwakingshare.info?pid=523806167&channel=2010002&pkg=com.diwaking0002.com"
    },

    {
        name: "DIWA vip",
        image: "game5.jpg",
        appLink: "https://diwavipshare.info?pid=378051113&channel=2050001&pkg=com.diwavip.h5"
    },

    {
        name: "DIWA slot",
        image: "game6.jpg",
        appLink: "https://sharediwaslot.cc?pid=408239201&channel=2010002&pkg=com.diwaslotwhl.app"
    },

    {
        name: "DIWA game",
        image: "game7.jpg",
        appLink: "https://diwagameshare.one?pid=333137709&channel=2010002&pkg=com.diwagamewhx.app"
    },
    
    {
    name: "DIWA win",
    image: "game8.jpg",
    appLink: "https://diwawinshare.vip?pid=319387500&channel=2010002&pkg=com.diwawin002.app"
    },
    
    {
    name: "DIWA play",
    image: "game9.jpg",
    appLink: "https://diwaplayshare.club?pid=313552253&channel=2010002&pkg=com.diwaplaywhl.app"
    },
    
    {
    name: "DIWA luck",
    image: "game10.jpg",
    appLink: "https://share1diwaluck.cyou?pid=533541509&channel=2010002&pkg=com.diwalucky2.app"
    },
    
    {
    name: "DIWA x",
    image: "game11.jpg",
    appLink: "https://diwaxshare.bet?pid=445464608&channel=2010002&pkg=com.diwax002.app"
    },
    
    {
    name: "Svip 777",
    image: "game12.jpg",
    appLink: "https://www.svip777.life?pid=423985731&channel=2050001&pkg=com.svip777.h5"
    },
    
    {
    name: "DIWA ace",
    image: "game13.jpg",
    appLink: "https://diwaaceshare.vip?pid=498568438&channel=2050002&pkg=com.diwaace02.h5"
    },
    
    {
    name: "DIWA rummy",
    image: "game14.jpg",
    appLink: "https://diwarummyshare.info?pid=407067072&channel=2050001&pkg=com.diwarummy.h5"
    },
    
    {
    name: "DIWA ok",
    image: "game15.jpg",
    appLink: "https://diwaokshare.io?pid=466606929&channel=2010001&pkg=com.diwaok.app"
    },
    
    {
    name: "DIWA wow",
    image: "game16.jpg",
    appLink: "https://diwawowshare.club?pid=271599078&channel=2010001&pkg=com.diwawow.app"
    },
    
    {
    name: "DIWA spin",
    image: "game17.jpg",
    appLink: "https://diwaspinshare.info?pid=384377023&channel=2050002&pkg=com.diwaspin002.h5"
    },
    
    {
    name: "DIWA fun",
    image: "game18.jpg",
    appLink: "https://diwafunshare.info?pid=341390834&channel=2050001&pkg=com.diwafun.h5"
    },
    
    {
    name: "DIWA bonus",
    image: "game19.jpg",
    appLink: "https://diwabonusshare.me?pid=485118965&channel=2010002&pkg=com.diwabonus002.com"
    },
    
    {
    name: "DIWA rich",
    image: "game20.jpg",
    appLink: "https://diwarichshare.me?pid=478599707&channel=2010701&pkg=com.diwarich701.app"
    },

    {
    name: "DIWA avt",
    image: "game21.jpg",
    appLink: "https://diwaavt.mba?pid=485030290&channel=2010002&pkg=com.diwaavtwhl.app"
    },

    {
    name: "DIWA joy",
    image: "game22.jpg",
    appLink: "https://diwajoyshare.info?pid=535164127&channel=2010002&pkg=com.diwajoy002.app"
   },

];


// ================================
// GET HTML ELEMENTS
// ================================

const gameList = document.getElementById("gameList");

const totalApps = document.getElementById("totalApps");

const searchInput = document.getElementById("searchInput");

const noResults = document.getElementById("noResults");


// ================================
// AUTOMATIC TOTAL GAME COUNT
// ================================

totalApps.textContent = String(games.length).padStart(2, "0");


// ================================
// DISPLAY GAMES
// ================================

function displayGames() {

    const searchText = searchInput.value.toLowerCase().trim();

    // SEARCH GAMES

    const filteredGames = games.filter(game => {

        return game.name.toLowerCase().includes(searchText);

    });


    // CLEAR OLD GAMES

    gameList.innerHTML = "";


    // NO RESULTS MESSAGE

    noResults.hidden = filteredGames.length !== 0;


    // CREATE GAME CARDS

    filteredGames.forEach(game => {

        const card = document.createElement("div");

        card.className = "game-card";


        // GAME CARD DESIGN

        card.innerHTML = `

            <img
                class="game-image"
                src="${game.image}"
                alt="${game.name}"
                loading="lazy"
            >

            <div class="game-info">

                <h3>${game.name}</h3>

                ${
                    game.appLink
                    ?
                    `
                    <a
                        href="${game.appLink}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="download-btn"
                    >
                        DOWNLOAD
                    </a>
                    `
                    :
                    `
                    <span class="download-btn no-link">
                        LINK NOT ADDED
                    </span>
                    `
                }

            </div>

        `;


        // ADD CARD TO WEBSITE

        gameList.appendChild(card);

    });

}


// ================================
// LIVE SEARCH
// ================================

searchInput.addEventListener("input", function() {

    displayGames();

});


// ================================
// INITIALIZE WEBSITE
// ================================

displayGames();
