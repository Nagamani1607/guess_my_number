let guessnumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

let display = function(message){
    document.querySelector('.message').textContent=message;

}
document.querySelector('.check').addEventListener('click',function(){
    let guess = Number(document.querySelector('.guess').value);
    if(!guess){
        display(' 😒no number found!')
    }
    else if(guess===guessnumber){
        display('correct guess 😎');
        document.querySelector('.number').textContent=guessnumber;
        document.querySelector('body').style .backgroundColor='#60b347';
        if(score>highscore){
            highscore=score;
            document.querySelector('.highscore').textContent=highscore;
        }
        
    }
    else if(guess!=guessnumber){
        if(score>1){
              display(guess>guessnumber? '📈Too High':'📉Too Low');
        score--;
        document.querySelector('.score').textContent=score;
        }
        else{
            display('💥 you lost the game!');
                    document.querySelector('.score').textContent=0;

        }
    }

})
document.querySelector('.again').addEventListener('click', function(){
    score=20;
    document.querySelector('body').style .backgroundColor='#000000';
    display('start guessing....')
    document.querySelector('.score').textContent= score;
    document.querySelector('.number').textContent='?';
    document.querySelector('.guess').value='';
})
