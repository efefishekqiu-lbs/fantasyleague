const data = {
   "galatasaray": {
     label: "Galatasaray",
     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Galatasaray_Sports_Club_Logo.png/960px-Galatasaray_Sports_Club_Logo.png",
     matches: [
       { target: "bayern", selfGoal: 1, targetGoal: 1 },
       { target: "real", selfGoal: 2, targetGoal: 2 },
       { target: "psg", selfGoal: 1, targetGoal: 0 }
     ]
   },
   "bayern": {
     label: "Bayern Munich",
     logo: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Logo_FC_Bayern_M%C3%BCnchen_%282002%E2%80%932017%29.svg",
     matches: [
       { target: "chelsea", selfGoal: 2, targetGoal: 2 },
       { target: "juventus", selfGoal: 1, targetGoal: 3 }
     ]
   },
   "real": {
     label: "Real Madrid",
     logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/893px-Real_Madrid_CF.svg.png",
     matches: [
       { target: "psg", selfGoal: 3, targetGoal: 1 },
       { target: "chelsea", selfGoal: 0, targetGoal: 0 }
     ]
   },
   "psg": {
     label: "PSG",
     logo: "https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg",
     matches: [
       { target: "juventus", selfGoal: 2, targetGoal: 2 },
       { target: "galatasaray", selfGoal: 0, targetGoal: 1 }
     ]
   },
   "chelsea": {
     label: "Chelsea",
     logo: "https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg",
     matches: [
       { target: "bayern", selfGoal: 2, targetGoal: 1 },
       { target: "real", selfGoal: 0, targetGoal: 0 }
     ]
   },
   "juventus": {
     label: "Juventus",
     logo: "https://upload.wikimedia.org/wikinews/en/d/d2/Juventus_Turin.svg",
     matches: [
       { target: "bayern", selfGoal: 2, targetGoal: 1 },
       { target: "psg", selfGoal: 2, targetGoal: 2 }
     ]
   },
   "arsenal": {
     label: "Arsenal",
     logo: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg",
     matches: [
       { target: "liverpool", selfGoal: 2, targetGoal: 1 },
       { target: "atletico", selfGoal: 1, targetGoal: 1 }
     ]
   },
   "liverpool": {
     label: "Liverpool",
     logo: "https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg",
     matches: [
       { target: "arsenal", selfGoal: 1, targetGoal: 2 },
       { target: "dortmund", selfGoal: 3, targetGoal: 1 }
     ]
   },
   "atletico": {
     label: "Atletico Madrid",
     logo: "https://upload.wikimedia.org/wikipedia/en/f/f9/Atletico_Madrid_Logo_2024.svg",
     matches: [
       { target: "roma", selfGoal: 2, targetGoal: 0 },
       { target: "arsenal", selfGoal: 1, targetGoal: 1 }
     ]
   },
   "roma": {
     label: "AS Roma",
     logo: "https://upload.wikimedia.org/wikipedia/sco/7/7d/AS_Roma%27s_logo_from_2017.png?20181111190503",
     matches: [
       { target: "atletico", selfGoal: 0, targetGoal: 2 },
       { target: "inter", selfGoal: 2, targetGoal: 1 }
     ]
   },
   "inter": {
     label: "Inter Milan",
     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/1200px-FC_Internazionale_Milano_2021.svg.png",
     matches: [
       { target: "roma", selfGoal: 1, targetGoal: 2 },
       { target: "lazio", selfGoal: 3, targetGoal: 0 }
     ]
   },
   "lazio": {
     label: "Lazio",
     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/S.S._Lazio_logo.svg/832px-S.S._Lazio_logo.svg.png",
     matches: [
       { target: "inter", selfGoal: 0, targetGoal: 3 },
       { target: "napoli", selfGoal: 2, targetGoal: 2 }
     ]
   },
   "napoli": {
     label: "Napoli",
     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/ACF_Fiorentina.svg/1378px-ACF_Fiorentina.svg.png",
     matches: [
       { target: "lazio", selfGoal: 2, targetGoal: 2 },
       { target: "fiorentina", selfGoal: 1, targetGoal: 1 }
     ]
   },
   "fiorentina": {
     label: "Fiorentina",
     logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/ACF_Fiorentina.svg/1378px-ACF_Fiorentina.svg.png",
     matches: [
       { target: "napoli", selfGoal: 1, targetGoal: 1 },
       { target: "milan", selfGoal: 0, targetGoal: 2 }
     ]
   },
   "milan": {
     label: "AC Milan",
     logo: "https://upload.wikimedia.org/wikinews/en/d/d2/Juventus_Turin.svg",
     matches: [
       { target: "fiorentina", selfGoal: 2, targetGoal: 0 },
       { target: "juventus", selfGoal: 1, targetGoal: 1 }
     ]
   },
   "porto": {
     label: "Porto",
     logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/f/f1/FC_Porto.svg/759px-FC_Porto.svg.png",
     matches: [
       { target: "benfica", selfGoal: 3, targetGoal: 1 },
       { target: "sporting", selfGoal: 2, targetGoal: 2 }
     ]
   },
   "benfica": {
     label: "Benfica",
     logo: "https://upload.wikimedia.org/wikipedia/en/thumb/a/a2/SL_Benfica_logo.svg/1200px-SL_Benfica_logo.svg.png",
     matches: [
       { target: "porto", selfGoal: 1, targetGoal: 3 },
       { target: "sporting", selfGoal: 0, targetGoal: 1 }
     ]
   },
   "sporting": {
     label: "Sporting CP",
     logo: "https://upload.wikimedia.org/wikipedia/sco/3/3e/Sporting_Clube_de_Portugal.png",
     matches: [
       { target: "porto", selfGoal: 2, targetGoal: 2 },
       { target: "benfica", selfGoal: 1, targetGoal: 0 }
     ]
   },
}; 
 
// Här calculater jag statisticen först gör jag allt 0 asså gör default och därefter räknar match score och lägger poeng på grund av situationer
function calculate() {
   $.each(data, function(k, v) {
      v.draw = 0
      v.win = 0
      v.lose = 0
      v.playedMatches = 0
      v.winRate = "0%"
      v.points = 0
      v.goals = 0
      v.goalsConceded = 0
      v.goalDifference = 0
   })

   $.each(data, function(teamKey, teamData) {
      if (!teamData || !teamData.matches) return

      $.each(teamData.matches, function(k, v) {
         let targetTeam = v.target

         if (data[teamKey] && data[targetTeam]) {
            data[teamKey].playedMatches++
            data[targetTeam].playedMatches++

            data[teamKey].goals += v.selfGoal
            data[targetTeam].goalsConceded += v.selfGoal

            data[targetTeam].goals += v.targetGoal
            data[teamKey].goalsConceded += v.targetGoal

            if (v.selfGoal === v.targetGoal) { 
               data[teamKey].draw++
               data[targetTeam].draw++
               data[teamKey].points++
               data[targetTeam].points++
            } else if (v.selfGoal > v.targetGoal) { 
               data[teamKey].win++
               data[teamKey].points += 3
               data[targetTeam].lose++
            } else { 
               data[targetTeam].win++
               data[targetTeam].points += 3
               data[teamKey].lose++
            }
         }
      })
   })

   $.each(data, function(k, v) {
      v.winRate = v.playedMatches > 0 ? ((v.win / v.playedMatches) * 100).toFixed(1) + "%" : "0%"
      v.goalDifference = v.goals - v.goalsConceded
   })
}

// Innan jag laddar/appendar elementer först calculater jag datan
function loadData() {
   calculate()

   $(".matches").html("")
   $.each(data, function(teamKey, teamData) {
      $.each(teamData.matches, function(k, v) {
         let targetTeam = data[v.target]
         if (!teamData || !targetTeam) return 
   
         $(".matches").append(`
            <div class="match">
               <div class="team-wrapper">
                  <img class="match-homeLogo" src="${teamData.logo}">
                  <div class="team-name">${teamData.label}</div>
               </div>
   
               <div class="match-score">${v.selfGoal} - ${v.targetGoal}</div>
   
               <div class="team-wrapper">
                  <img class="match-awayLogo" src="${targetTeam.logo}">
                  <div class="team-name">${targetTeam.label}</div>
               </div>
            </div>   
         `)
      })
   })

   $(".tableWrapper").html("")
   let index = 0

  //  Här sorterar jag baserad på poäng därefter målskillnad
   let sorted = Object.values(data).sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points
      return (b.goalDifference) - (a.goalDifference)
   })

   $.each(sorted, function(k, v) {
      index++
      let color = "color: var(--headerbg)"
      if (index <= 4) color = "color: #3BB552;"
      else if (index === 5) color = "color: #288EEA;"
      else if (index === 6) color = "color: #0AD8D8;"
      else if (index === 17 || index === 18) color = "color: #EF5158;"

      $(".tableWrapper").append(`
        <tr>
         <td style="width: 0vw !important;">
            <span style="${color} font-weight: 600;">#${index}</span>
         </td>
         <td style="position: relative; width: 12vw;">
            <img style="position: absolute; top: 2.9vh; left: 0.7vw;" src="${v.logo}">
            <span style="position: absolute; top: 1.5vh; left: 2.4vw;">${v.label}</span>
         </td>
         <td style="width: 3vw !important;">
            <span>${v.playedMatches}</span>
         </td>

         <td>
            <span>${v.win}</span>
         </td>
         <td>
            <span>${v.lose}</span>
         </td>
         <td>
            <span>${v.draw}</span>
         </td>
         <td>
            <span>${v.goals}</span>
         </td>
         <td>
            <span>${v.goalsConceded}</span>
         </td>
         <td>
            <span>${v.goalDifference}</span>
         </td>
         <td>
            <span>${v.winRate}</span>
         </td>
         <td>
            <span>${v.points}</span>
         </td>
        </tr>    
      `)
   })
   $('th').click(function(){
    let table = $(this).parents('table').eq(0);
    let rows = table.find('tr:gt(0)').toArray().sort((a,b)=>{
      let i = $(this).index();
      let vA = $(a).children('td').eq(i).text();
      let vB = $(b).children('td').eq(i).text();
      return $.isNumeric(vA) && $.isNumeric(vB) ? vA - vB : vA.localeCompare(vB);
    });
    this.asc = !this.asc;
    if (!this.asc) rows = rows.reverse();
    for (let i = 0; i < rows.length; i++) table.append(rows[i]);
  });
  
  }

calculate()
setTimeout(() => {
  loadData()
}, 150);

// Här har jag en function som endrar teman, jag har en parameter för set och det är för att jag använder denna functionen när sidan laddas så jag vill inte setta local storage item när den är redan satten
function setTheme(type, set) {
  if (type === "darkmode" || type === "lightmode") {
    document.documentElement.setAttribute("data-theme", type);
    if (set == true) {
      document.body.dataset.theme = type;
      localStorage.setItem("theme", type);
    }
    $("footer>img").attr("src", `./logo_${type}.png`)
    $(`.checkbox-switch>div`).css("background-color", "transparent")
    $(`.checkbox-switch[data-type="${type}"]>div`).css("background-color", "var(--checkboxbg)").css("border", "2px solid var(--checkboxcheckedborder)")
  }
}

window.onload = () => {
  setTheme("darkmode", false)
  const theme = localStorage.getItem("theme");
  if (theme) setTheme(theme, true);
};

// Det är en framework som kontrolerar om elementen man ger är visible om den är inte den gömmer den ger optimisering och animationer
const observer = new IntersectionObserver((element) => {

  element.forEach((e) => {
      if (e.isIntersecting) {
          e.target.style.opacity = "1"
      } else {
          e.target.style.opacity = "0"
      }
  })
})

const explainSection = document.querySelectorAll(".intersect")
explainSection.forEach(e => {
  observer.observe(e)
})

// Här har jag en function som kontrolerar om client har scrollat så om den har scrollat mer en 200 pixels jag öppnar en div som är navigator till längst upp av sidan
$(window).scroll(() => {
  if ($(window).scrollTop() > 200) {
    $('.scrollTop').css("opacity", "100%").css("pointer-events", "auto")
  } else {
    $(".scrollTop").css("opacity", "0").css("pointer-events", "none")
  }
})
$('.scrollTop').click(() => $('html,body').animate({scrollTop:0}, 300));
