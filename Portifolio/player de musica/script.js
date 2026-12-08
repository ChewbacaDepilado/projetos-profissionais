const cover = document.getElementById('cover')
const play = document.getElementById('play')
const song = document.querySelector('#audio')
const songName = document.getElementById('song-name');
const bandName = document.querySelector('#band-name')
const next = document.getElementById('next')
const previous = document.getElementById('previous')
const currentProgress = document.querySelector('#current-progress')
const progressContainer = document.querySelector('#progress-container')
const shuffle = document.querySelector('#shuffle')


const roundabout ={
    songName: 'Roundabout',
    artist: 'Yes',
    file: 'roundabout'
}
const holyWar ={
    songName: 'Holy War',
    artist: 'Megadeth',
    file: 'holy_war'
}
const TheNumberOftheBeast ={
    songName: 'Hallowed Be Thy Name',
    artist: 'Iron Maiden',
    file: 'hallowed_be_thy_name'
}

let isPlaying = false
let isShuffled = false
const playlist = [roundabout, holyWar, TheNumberOftheBeast]
let sortedPlaylist = [...playlist]
let index = 0



function playSong(){
    play.querySelector(".bi").classList.remove('bi-play-circle-fill')
    play.querySelector(".bi").classList.add('bi-pause-circle-fill')
    song.play()
    isPlaying = true
}

function pauseSong(){
    play.querySelector(".bi").classList.add('bi-play-circle-fill')
    play.querySelector(".bi").classList.remove('bi-pause-circle-fill')
    song.pause()
    isPlaying = false
}

function playPause(){
    if(isPlaying === true){
        pauseSong()
    } else {
        playSong()
    }
}

function initialize(){
    cover.src = `img/${sortedPlaylist[index].file}.webp`
    song.src = `songs/${sortedPlaylist[index].file}.mp3`
    songName.innerText = sortedPlaylist[index].songName
    bandName.innerText = sortedPlaylist[index].artist
}

function previousSong(){
    if(index === 0){
        index = sortedPlaylist.length -1
    } else {
    index -= 1
    }
    initialize()
    playSong()
}

function nextSong(){
    if(index ===  sortedPlaylist.length -1 ){
        index = 0
    } else {
    index += 1
    }
    initialize()
    playSong()
}

function updateProgressBar(){
    song.currentTime
    song.duration
    const barWidth = (song.currentTime/song.duration)*100
    currentProgress.style.setProperty('--progress', `${barWidth}%`)
}

function jumpTo(event){
    const width = progressContainer.clientWidth
    const clickPosition = event.offsetX
    const jumpToTime = (clickPosition/width)*song.duration
    song.currentTime = jumpToTime
}

function shuffleArray(preShuffleArray){
    const size = preShuffleArray.length
    let currentIndex = size - 1
    while(currentIndex > 0){
       let randomIndex = Math.floor(Math.random() * size)
       let aux = preShuffleArray[currentIndex]
       preShuffleArray[currentIndex] = preShuffleArray[randomIndex]
       preShuffleArray[randomIndex] = aux
       currentIndex -= 1
    }
}

function shuffleMusic(){
    if(isShuffled === false){
        isShuffled = true
        shuffleArray(sortedPlaylist)
        shuffle.classList.add('button-active')
    } else {
        isShuffled = false
        sortedPlaylist = [...playlist]
        shuffle.classList.remove('button-active')
    }
}

initialize()
play.addEventListener('click', playPause)
previous.addEventListener('click', previousSong)
next.addEventListener('click', nextSong)
song.addEventListener('timeupdate', updateProgressBar)
progressContainer.addEventListener('click', jumpTo)
shuffle.addEventListener('click', shuffleMusic)