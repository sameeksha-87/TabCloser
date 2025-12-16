
document.getElementById('setTimer').addEventListener('click',()=>{
    const minutes = document.getElementById('minutes').value;
    if(minutes>0){
        chrome.runtime.sendMessage({command:"startTimer",minutes:parseInt(minutes)});
        document.getElementById('status').textContent=`Timer set for ${minutes} minutes!`;
        setTimeout(()=>{
        document.getElementById('status').textContent='';
        },2000);
    }else{
        document.getElementById('status').textContent=`Please enter valid number of minutes.`;
        document.getElementById('status').style.color= 'white';
    }  
});

