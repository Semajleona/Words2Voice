// BANK PAGE 
/*let mypage = 0
let count = 8
let currentcontainer = ".savedwords"


document.querySelector('#addnewcategory').addEventListener('click', addNewCategory)
// clicked btns for pagination

document.querySelector('.wordsbtn').addEventListener('click', showmywords)
document.querySelector('.phrasesbtn').addEventListener('click', showmyphrases)
document.querySelector('.photosbtn').addEventListener('click', showmyphotos)

document.querySelector('#next').addEventListener('click', nextPage)
document.querySelector('#previous').addEventListener('click', previousPage)

let myCategoriesList = ["colors", "numbers", "feelings"]

function addNewCategory() {
    let newCategory = document.querySelector('#inputcategory').value

    for (let i = 0; i < myCategoriesList.length; i++) {

        if (myCategoriesList[i] === newCategory.toLowerCase())

            return // this loop checks my list of categories before adding a duplicate name
    }

    let categoryInfo = {
        name: newCategory
    }

    fetch('/categories', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(categoryInfo)

    })
        .then(res => res.json())
        .then(data => {
            myCategoriesList.push(data.name.toLowerCase())
            let li = document.createElement('li')
            let button = document.createElement('button')


            button.innerText = data.name

            li.appendChild(button)
            document.querySelector('#categorymenu').appendChild(li)

            let dropdown = document.createElement('option')

            dropdown.innerText = data.name
            dropdown.value = data.name
            document.querySelector('#wordcategory').appendChild(dropdown)

            document.querySelector('#inputcategory').value = ""
        })





}






function Categoriescategories() {

    fetch('/categories')
        .then(res => res.json())
        .then(data => {
            for (let i = 0; i < data.length; i++) {
                let categoryName = data[i].name
                myCategoriesList.push(categoryName.toLowerCase())

                let li = document.createElement('li')
                let button = document.createElement('button')

                button.innerText = categoryName

                li.appendChild(button)
                document.querySelector('#categorymenu').appendChild(li)


                let dropdown = document.createElement('option')
                dropdown.innerHTML = categoryName
                dropdown.value = categoryName

                document.querySelector('#wordcategory').appendChild(dropdown)

            }




        })
}


let myWordbank = []
document.querySelector('#addbankbtn').addEventListener('click', addingtobank)
// when adding a word to the bank this function will run when the button is clicked


function addingtobank() {



    let userInput = document.querySelector('#wordinput').value
    let type = document.querySelector('#wordtype').value
    let category = document.querySelector('#wordcategory').value
    let photo = mySavedPhotos

    if (userInput === "") { return }

    let newWord = {
        word: userInput,
        type: type,
        category: category,
        photo: photo
    }
    console.log(newWord)
    fetch('/words', { // this fetch is going inside the function becauase it is specific to this function only
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newWord)
    })
        .then(res => res.json())


        .then(data => {
            console.log(data)
            myWordbank.push(data) // adding my new word to th end of the word bank
            showInBank()
            // this is not to delelte, this is so that after the word or photo is added to the bank the input feild returns to blank which is also why it inside of the function.
            document.querySelector('#wordinput').value = ""
            mySavedPhotos = ""

            console.log(myWordbank)
        })

}
function getMyWords() {
    fetch('/words')
        .then(res => res.json())
        .then(data => {
            myWordbank = data
            showInBank()
        })
        .catch(err => console.log(err))
}


function showInBank() {


    document.querySelectorAll('.savedphotos .dynamicphoto').forEach(function (photo) {
    photo.remove()
})// this stops a duplicate of a perviously added word  in the DOM when adding a new one
    document.querySelector('.savedwords').innerText = ""
    document.querySelector('.savedphrases').innerText = ""

    for (let i = 0; i < myWordbank.length; i++) {
        // targets html and creates a new div where the word is going to be inside of in the scroll box
        let box = document.createElement('div')
        box.className = "bankitem"



        // this creates the actual desired word to be saved
        let span = document.createElement('span')
        span.innerText = myWordbank[i].word


        box.appendChild(span)

        let cardbuttons = document.createElement('div')
        cardbuttons.className = "cardbuttons"

        let editbutton = document.createElement('button')
        editbutton.innerText = "Edit"
        cardbuttons.appendChild(editbutton)
        editbutton.addEventListener('click', function () {
            let myupdatedWord = prompt('Edit my word', myWordbank[i].word)

            editWord(myWordbank[i]._id, myupdatedWord)
        })

        let deletebutton = document.createElement('button')
        deletebutton.innerText = "Delete"
        cardbuttons.appendChild(deletebutton)
        box.appendChild(cardbuttons)
        deletebutton.addEventListener('click', function () {
            console.log(myWordbank[i]._id)
            deleteitems(myWordbank[i]._id)
        })// this fumction rums when delete button is clicked 

        // this displays the saved items in my bank
        if (myWordbank[i].type === "word") {
            document.querySelector('.savedwords').appendChild(box)
        }


        if (myWordbank[i].type === "phrase") {
            document.querySelector('.savedphrases').appendChild(box)
        }

    
        
        
        
        
     
      
        
        if (myWordbank[i].type === "photo") {

    box.classList.add('dynamicphoto')

    let img = document.createElement('img')
    img.src = myWordbank[i].photo
    box.appendChild(img)
    document.querySelector('.savedphotos').appendChild(box)
}
        
        
        
        
        
        
        
        
        
        
        
        
    }


    showPage()
}
// MIGHT TAKE OUT


// THESE FUNCTIONS ARE FOR THE PAGINATION BOX TO SHOW AND HIDE PAGES
function showmywords() {
    document.querySelector('.savedwords').style.display = "flex"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedwords" // picks which section wors phrases photos
    mypage = 0 // returns back to thee  1st page
    showPage() // display my 8 items

}


function showmyphrases() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "flex"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphrases"
    mypage = 0
    showPage()




}



function showmyphotos() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "flex"


    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphotos"
    mypage = 0
    showPage()


}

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

document.querySelector('#colorsbtn').addEventListener("click", myColors)
document.querySelector('#numbersbtn').addEventListener("click", myNumbers)
document.querySelector('#feelingsbtn').addEventListener("click", myFeelings)




function myCategories() {
    console.log('mycategories')
}

function myColors() {
    console.log('colorsbtn')
}

function myNumbers() {
    console.log('numbersbtn')
}

function myFeelings() {
    console.log('feelingsbtn')
}

//cloudinary

let mySavedPhotos = ""

let myCloudinary = cloudinary.createUploadWidget({
    cloudName: 'qbptmw16',
    uploadPreset: 'words2voice_upload',
    multiple: false
},



    function (error, result) {



        if (!error && result.event === "success") {
            mySavedPhotos = result.info.secure_url
            console.log(mySavedPhotos)
        }
    })
document.querySelector('#uploadphoto').addEventListener('click', myUploadedPhoto)

function myUploadedPhoto() {
    myCloudinary.open()
}


//delting by id in mongodb id is used in newer version of mangodb
function deleteitems(id) {
    fetch('/words/' + id, {
        method: 'DELETE'
    })
        .then(res => {
            console.log(res.status) // tell you if the the server processed the request
            if (res.ok) {
                getMyWords()
            }
        })
}


function editCategory() {

}

function deleteCategory() {

}

function editWord(id, myupdateWord) {
    fetch('/words/' + id, {
        headers: { 'Content-Type': 'application/json' },
        method: 'PUT',
        body: JSON.stringify({ word: myupdateWord })
    }).then(res => {
        if (res.ok) {
            getMyWords()
        }
    })
}

function deleteWord() {

}




getMyWords()
Categoriescategories()
showmywords() */

// BANK PAGE 
let mypage = 0
let count = 8
let currentcontainer = ".savedwords"


document.querySelector('#addnewcategory').addEventListener('click', addNewCategory)
// clicked btns for pagination

document.querySelector('.wordsbtn').addEventListener('click', showmywords)
document.querySelector('.phrasesbtn').addEventListener('click', showmyphrases)
document.querySelector('.photosbtn').addEventListener('click', showmyphotos)

document.querySelector('#next').addEventListener('click', nextPage)
document.querySelector('#previous').addEventListener('click', previousPage)

let myCategoriesList = ["colors", "numbers", "feelings"]

function addNewCategory() {
    let newCategory = document.querySelector('#inputcategory').value

    for (let i = 0; i < myCategoriesList.length; i++) {

        if (myCategoriesList[i] === newCategory.toLowerCase())

            return // this loop checks my list of categories before adding a duplicate name
    }

    let categoryInfo = {
        name: newCategory
    }

    fetch('/categories', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(categoryInfo)

    })
        .then(res => res.json())
        .then(data => {
            myCategoriesList.push(data.name.toLowerCase())
            let li = document.createElement('li')
            let button = document.createElement('button')


            button.innerText = data.name

            li.appendChild(button)
            document.querySelector('#categorymenu').appendChild(li)

            let dropdown = document.createElement('option')

            dropdown.innerText = data.name
            dropdown.value = data.name
            document.querySelector('#wordcategory').appendChild(dropdown)

            document.querySelector('#inputcategory').value = ""
        })





}






function Categoriescategories() {

    fetch('/categories')
        .then(res => res.json())
        .then(data => {
            for (let i = 0; i < data.length; i++) {
                let categoryName = data[i].name
                myCategoriesList.push(categoryName.toLowerCase())

                let li = document.createElement('li')
                let button = document.createElement('button')

                button.innerText = categoryName

                li.appendChild(button)
                document.querySelector('#categorymenu').appendChild(li)


                let dropdown = document.createElement('option')
                dropdown.innerHTML = categoryName
                dropdown.value = categoryName

                document.querySelector('#wordcategory').appendChild(dropdown)

            }




        })
}


let myWordbank = []
document.querySelector('#addbankbtn').addEventListener('click', addingtobank)
// when adding a word to the bank this function will run when the button is clicked


function addingtobank() {



    let userInput = document.querySelector('#wordinput').value
    let type = document.querySelector('#wordtype').value
    let category = document.querySelector('#wordcategory').value
    let photo = mySavedPhotos

    if (userInput === "") { return }

    let newWord = {
        word: userInput,
        type: type,
        category: category,
        photo: photo
    }
    console.log(newWord)
    fetch('/words', { // this fetch is going inside the function becauase it is specific to this function only
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newWord)
    })
        .then(res => res.json())


        .then(data => {
            console.log(data)
            myWordbank.push(data) // adding my new word to th end of the word bank
            showInBank()
            // this is not to delelte, this is so that after the word or photo is added to the bank the input feild returns to blank which is also why it inside of the function.
            document.querySelector('#wordinput').value = ""
            mySavedPhotos = ""

            console.log(myWordbank)
        })

}
function getMyWords() {
    fetch('/words')
        .then(res => res.json())
        .then(data => {
            myWordbank = data
            showInBank()
        })
        .catch(err => console.log(err))
}


function showInBank() {


    document.querySelector('.savedphotos').innerText = "" // this stops a duplicate of a perviously added word  in the DOM when adding a new one
    document.querySelector('.savedwords').innerText = ""
    document.querySelector('.savedphrases').innerText = ""

    for (let i = 0; i < myWordbank.length; i++) {
        // targets html and creates a new div where the word is going to be inside of in the scroll box
        let box = document.createElement('div')
        box.className = "bankitem"



        // this creates the actual desired word to be saved
        let span = document.createElement('span')
        span.innerText = myWordbank[i].word


        span.addEventListener('click', function () {
            document.querySelector('#mysentence').value += myWordbank[i].word + " "
        })
        box.appendChild(span)

        let cardbuttons = document.createElement('div')
        cardbuttons.className = "cardbuttons"

        let editbutton = document.createElement('button')
        editbutton.innerText = "Edit"
        cardbuttons.appendChild(editbutton)
        editbutton.addEventListener('click', function () {
            let myupdatedWord = prompt('Edit my word', myWordbank[i].word)

            editWord(myWordbank[i]._id, myupdatedWord)
        })

        let deletebutton = document.createElement('button')
        deletebutton.innerText = "Delete"
        cardbuttons.appendChild(deletebutton)
        box.appendChild(cardbuttons)
        deletebutton.addEventListener('click', function () {
            console.log(myWordbank[i]._id)
            deleteitems(myWordbank[i]._id)
        })// this fumction rums when delete button is clicked 

        // this displays the saved items in my bank
        if (myWordbank[i].type === "word") {
            document.querySelector('.savedwords').appendChild(box)
        }


        if (myWordbank[i].type === "phrase") {
            document.querySelector('.savedphrases').appendChild(box)
        }

        if (myWordbank[i].type === "photo") {
            let img = document.createElement('img')
            img.src = myWordbank[i].photo
            img.addEventListener('click', function () {
                document.querySelector('#mysentence').value += myWordbank[i].word + " "
            })
            box.appendChild(img)
            document.querySelector('.savedphotos').appendChild(box)
        }
    }


    showPage()
}
// MIGHT TAKE OUT


// THESE FUNCTIONS ARE FOR THE PAGINATION BOX TO SHOW AND HIDE PAGES
function showmywords() {
    document.querySelector('.savedwords').style.display = "flex"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedwords" // picks which section wors phrases photos
    mypage = 0 // returns back to thee  1st page
    showPage() // display my 8 items

}


function showmyphrases() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "flex"
    document.querySelector('.savedphotos').style.display = "none"

    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphrases"
    mypage = 0
    showPage()




}



function showmyphotos() {
    document.querySelector('.savedwords').style.display = "none"
    document.querySelector('.savedphrases').style.display = "none"
    document.querySelector('.savedphotos').style.display = "flex"


    // this is how each page in the container is viewed one at a time 
    currentcontainer = ".savedphotos"
    mypage = 0
    showPage()


}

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

document.querySelector('#colorsbtn').addEventListener("click", myColors)
document.querySelector('#numbersbtn').addEventListener("click", myNumbers)
document.querySelector('#feelingsbtn').addEventListener("click", myFeelings)




function myCategories() {
    console.log('mycategories')
}

function myColors() {
    console.log('colorsbtn')
}

function myNumbers() {
    console.log('numbersbtn')
}

function myFeelings() {
    console.log('feelingsbtn')
}

//cloudinary

let mySavedPhotos = ""

let myCloudinary = cloudinary.createUploadWidget({
    cloudName: 'qbptmw16',
    uploadPreset: 'words2voice_upload',
    multiple: false
},



    function (error, result) {



        if (!error && result.event === "success") {
            mySavedPhotos = result.info.secure_url
            console.log(mySavedPhotos)
        }
    })
document.querySelector('#uploadphoto').addEventListener('click', myUploadedPhoto)

function myUploadedPhoto() {
    myCloudinary.open()
}


//delting by id in mongodb id is used in newer version of mangodb
function deleteitems(id) {
    fetch('/words/' + id, {
        method: 'DELETE'
    })
        .then(res => {
            console.log(res.status) // tell you if the the server processed the request
            if (res.ok) {
                getMyWords()
            }
        })
}


function editCategory() {

}

function deleteCategory() {

}

function editWord(id, myupdateWord) {
    fetch('/words/' + id, {
        headers: { 'Content-Type': 'application/json' },
        method: 'PUT',
        body: JSON.stringify({ word: myupdateWord })
    }).then(res => {
        if (res.ok) {
            getMyWords()
        }
    })
}

function deleteWord() {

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
Categoriescategories()
showmywords()
