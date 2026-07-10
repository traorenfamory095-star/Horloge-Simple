function time(){
    let setTime = new Date();

    let heures = setTime.getHours()
    let minutes = setTime.getMinutes()
    let seconds = setTime.getSeconds()

    heures = heures < 10? "0" + heures : heures;
    minutes = minutes < 10? "0" + minutes : minutes;
    seconds = seconds < 10? "0" + seconds : seconds;

    document.getElementById('hrs').innerHTML = `${heures}`
    document.getElementById('mins').innerHTML = `${minutes}`
    document.getElementById('secs').innerHTML = `${seconds}`
}

time()

setInterval(time,1000)