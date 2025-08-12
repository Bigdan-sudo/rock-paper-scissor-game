
let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");
let interogateYou = document.getElementById("interogateYou")
const texts = ["✌️", "✊", "🤚"];

let myH3 = document.getElementById("myH3")


let h4you = 0;
let h4computer = 0;
let youS = document.getElementById("h4you")
let CompS = document.getElementById("h4computer")





function ciotcos(){
    
    rock.onclick = function(){
        interogateYou.textContent = '✊'
        
        const randomIndex = Math.floor(Math.random() * texts.length);
        const textAles = texts[randomIndex];
        interogateRandom.textContent = `${textAles}`

        if (textAles == texts[0]) {
            myH3.textContent = `You Win! rock beats scissors`;
            myH3.style.color = '#00cc66';



            youWin()
            
            h4you++;
            updateScores();

        }

        else if (textAles == texts[2]) {
            myH3.textContent = `You Lose! paper beats rock`;
            myH3.style.color = '#cc3333'

            youlose()

            h4computer++;
            updateScores();
        }

        
        else if (textAles == texts[1]) {
            myH3.textContent = `It's a draw`;
            myH3.style.color = '#aaaaaa'


            resetStyles(interogateYou, interogateRandom);
              
        }


        
        
    }
    paper.onclick = function(){
        interogateYou.textContent = '🤚'

        const randomIndex = Math.floor(Math.random() * texts.length);
        const textAles = texts[randomIndex];
        interogateRandom.textContent = `${textAles}`

        if (textAles == texts[0]) {
            myH3.textContent = `You Lose! scissors beats paper`;
            myH3.style.color = '#cc3333'

            youlose()

            h4computer++;
            updateScores();
        }

        else if (textAles == texts[1]) {
            myH3.textContent = `You Win! paper beats rock`;
            myH3.style.color = '#00cc66';

            youWin()

            h4you++;
            updateScores();

        }


        else if (textAles == texts[2]) {
            myH3.textContent = `It's a draw`;
            myH3.style.color = '#aaaaaa'

            resetStyles(interogateYou, interogateRandom);
              
        }



        
        
    }
    scissors.onclick = function(){
        interogateYou.textContent = '✌️'

        const randomIndex = Math.floor(Math.random() * texts.length);
        const textAles = texts[randomIndex];
        interogateRandom.textContent = `${textAles}`

        if (textAles == texts[0]) {
            myH3.textContent = `It's a draw`;
            myH3.style.color = '#aaaaaa'

            resetStyles(interogateYou, interogateRandom);
              
        }


        else if (textAles == texts[1]) {
            myH3.textContent = `You Lose! rock beats scissors`;
            myH3.style.color = '#cc3333'

            youlose()

            h4computer++;
            updateScores();
        }


        else if (textAles == texts[2]) {
            myH3.textContent = `You Win! scissors beats paper`;
            myH3.style.color = '#00cc66';

            youWin()

            h4you++;
            updateScores();

        }

    }










    function updateScores() {
        youS.textContent = `You: ${h4you}`;
        CompS.textContent = `Computer: ${h4computer}`;
    }


    function pulse(element) {
        element.style.transition = "transform 0.3s ease";
        element.style.transform = "scale(1.2)";
        
        setTimeout(() => {
          element.style.transform = "scale(1)";
        }, 300);
      }


      function shakeElement(element) {
        [0, 50, 100, 150, 200].forEach((t, i) =>
          setTimeout(() => element.style.transform = `translateX(${i === 4 ? 0 : i % 2 ? 5 : -5}px)`, t)
        );
      }


    function resetStyles(...elements) {
        elements.forEach(el => {
          Object.assign(el.style, {
            boxShadow: 'none',
            borderRadius: '0',
            animation: 'none',
            transform: 'none' // dacă folosești și shake
          });
        });
    }


    function youWin(){
        [interogateYou, interogateRandom].forEach(el => {
            Object.assign(el.style, { boxShadow: 'none', borderRadius: '0', animation: 'none' });
          });
          

        interogateYou.style.animation = 'winGlow 0.6s ease-out'
        interogateYou.style.boxShadow = '0 0 20px 5px #00ff88'
        interogateYou.style.borderRadius = '50%'
        pulse(interogateYou)


        shakeElement(interogateRandom)
    }
    function youlose(){
        [interogateYou, interogateRandom].forEach(el => {
            Object.assign(el.style, { boxShadow: 'none', borderRadius: '0', animation: 'none' });
          });
          

        interogateRandom.style.animation = 'winGlow 0.6s ease-out'
        interogateRandom.style.boxShadow = '0 0 20px 5px #00ff88'
        interogateRandom.style.borderRadius = '50%'
        pulse(interogateRandom)


        shakeElement(interogateYou)
    }
}

ciotcos()