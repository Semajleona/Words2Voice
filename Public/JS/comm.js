let myWordbank = []
let mypage = 0
let count = 8
let currentcontainer = ".savedwords"

document.querySelector('.wordsbtn').addEventListener('click', showmywords)
document.querySelector('.phrasesbtn').addEventListener('click', showmyphrases)
document.querySelector('.photosbtn').addEventListener('click', showmyphotos)

document.querySelector('#next').addEventListener('click', nextPage)
document.querySelector('#previous').addEventListener('click', previousPage)
function showPage() {
    let myitems = document.querySelectorAll(currentcontainer + ' .bankitem')
    let start = mypage * count
    let end = start + count

    for (let i = 0; i < myitems.length; i++) {

        if (i >= start && i < end) {
            myitems[i].style.display = ""
        }
        else {
            myitems[i].style.display = "none"
        }
    }
}

function nextPage() {
    let items = document.querySelectorAll(currentcontainer + ' .bankitem')

    if ((mypage + 1) * count < items.length) {

        mypage++
        showPage()
    }
}

function previousPage() {

    if (mypage > 0) {
        mypage-- // moving page backwards
        showPage()
    }
}

function getMyWords() {
    fetch('/words')
        .then(res => res.json())
        .then(data => {
            myWordbank = data
            showMySavedWords()

        })
        .catch(err => console.log(err))
}



function showMySavedWords() {

    for (let i = 0; i < myWordbank.length; i++) {
        let button = document.createElement('button')
        button.className = "bankitem"
        button.innerText = myWordbank[i].word

        button.addEventListener('click', function () {
            document.querySelector('#mysentence').value += myWordbank[i].word + " "
        })




        if (myWordbank[i].type === "word") {
            document.querySelector('.savedwords').appendChild(button)
        }

        if (myWordbank[i].type === "phrase") {

            document.querySelector('.savedphrases').appendChild(button)
        }


        if (myWordbank[i].photo) {
            let img = document.createElement('img')
            img.className = 'bankitem'
            img.src = myWordbank[i].photo

            img.addEventListener('click', function () {
                document.querySelector('#mysentence').value += myWordbank[i].word + " "
            })
            document.querySelector('.savedphotos').appendChild(img)
        }
    }

    showPage()

}
//THESE FUNCTIONS ARE FOR THE PAGINATION BOX TO SHOW AND HIDE PAGES
function showmywords() {
    document.querySelector('.savedwords').style.display = "block"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedwords" // picks which section wors phrases photos
    mypage = 0 // returns back to thee  1st page
    showPage() // display my 8 items

}


function showmyphrases() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "block"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphrases"
    mypage = 0
    showPage()




}
function showmyphotos() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "block"


    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphotos"
    mypage = 0
    showPage()


}
function wordstovoice() {
    let text = document.getElementById('mysentence').value;
    let myVoice = new SpeechSynthesisUtterance();
    myVoice.text = text;
    myVoice.volume = 1;
    myVoice.rate = 1;
    window.speechSynthesis.speak(myVoice);
}

document.querySelector('.delete').addEventListener('click', clearMySenetence)

function clearMySenetence() {


    document.querySelector('#mysentence').value = ""
}

getMyWords()
showmywords()