let currentUser="";
let current=0;
let answersGiven=[];
let leaderboardData=[]; 
let questions=[
{q:"HTML full form?",a:["Hyper Text Markup Language","High Text","Hyper Tool"],c:0},
{q:"CSS used for?",a:["Structure","Styling","Database"],c:1},
{q:"JavaScript used for?",a:["Design","Interactivity","Storage"],c:1},
{q:"Which tag for image?",a:["<img>","<image>","<src>"],c:0},
{q:"CSS property for text color?",a:["font-style","color","background"],c:1}
];

function login(){
    let name=document.getElementById("username").value;
    if(name===""){alert("Enter name");return;}
    currentUser=name;
    answersGiven=new Array(questions.length).fill(null);
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("mainContent").classList.remove("hidden");
    show();
    loadLeaderboard();
}

function calculateScore(){
    let score=0;
    answersGiven.forEach((ans,i)=>{
        if(ans===questions[i].c) score++;
    });
    document.getElementById("score").innerText="Score: "+score;
    return score;
}

function show(){
    let q=questions[current];
    document.getElementById("question").innerText="Q"+(current+1)+". "+q.q;
    let ansDiv=document.getElementById("answers");
    ansDiv.innerHTML="";
    q.a.forEach((ans,i)=>{
        let btn=document.createElement("button");
        btn.innerText=ans;
        
        if(answersGiven[current]!==null){
            if(i===q.c) btn.classList.add("correct");
            if(i===answersGiven[current] && i!==q.c) btn.classList.add("wrong");
        }
        btn.onclick=()=>{
            answersGiven[current]=i;
            calculateScore();
            show();
        };
        ansDiv.appendChild(btn);
    });
}

function next(){
    if(current<questions.length-1){
        current++;
        show();
    }else{
        let finalScore=calculateScore();
        saveScore(finalScore);
        alert("Quiz Completed! Score: "+finalScore);
        current=0;
        answersGiven=new Array(questions.length).fill(null);
        show();
    }
}

function previous(){
    if(current>0){
        current--;
        show();
    }
}


function saveScore(score){
    leaderboardData.push({name:currentUser, score:score});
    leaderboardData.sort((a,b)=>b.score - a.score); 
    if(leaderboardData.length>5) leaderboardData = leaderboardData.slice(0,5); 
    loadLeaderboard();
}


function loadLeaderboard(){
    let board=document.getElementById("leaderboard");
    board.innerHTML="";
    leaderboardData.forEach(item=>{
        board.innerHTML+=`<div class="leaderboard-item">${item.name} - ${item.score}</div>`;
    });
}

function downloadResume(){
    let content="Savita Khairnar\nFrontend Developer\nSkills: HTML, CSS, JavaScript";
    let blob=new Blob([content],{type:"text/plain"});
    let link=document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download="Savita_Resume.txt";
    link.click();
}