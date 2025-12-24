///////////////////////////
/* Select HTML Elements */
/////////////////////////

let form = document.getElementById("form");
let addContactBotton = document.getElementById("addContactBotton");
let closeFormBotton = document.getElementById("closeFormBotton");
let cancelBotton = document.getElementById("cancelBotton");
let saveBotton = document.getElementById("saveBotton");
let updateBotton = document.getElementById("updateBotton");
let displayArea = document.getElementById("displayArea");
let emptyOption = document.getElementById("emptyOption");
let deleteBtn = document.getElementById("deleteBtn");
let totalContacts = document.getElementById("totalContacts");
let contactsNum = document.getElementById("contactsNum");
let favoriteDisplayAres = document.getElementById("favoriteDisplayAres");
let emergencyDisplayAres = document.getElementById("emergencyDisplayAres");
let emailSpan = document.getElementById("emailSpan");
let addressSpan = document.getElementById("addressSpan");
let groupSpan = document.getElementById("groupSpan");

////////////////////
/* Select Inputs */
//////////////////

let imageInput = document.getElementById("imageInput");
let fullNameInput = document.getElementById("fullNameInput");
let phoneNumberInput = document.getElementById("phoneNumberInput");
let emailInput = document.getElementById("emailInput");
let addressInput = document.getElementById("addressInput");
let groupInbut = document.getElementById("groupInbut");
let noteInput = document.getElementById("noteInput");
let searchInput = document.getElementById("searchInput");
let favoriteCheck = document.getElementById("favoriteCheck");
let emergencyCheck = document.getElementById("emergencyCheck");

///////////////////
/* Default View */
/////////////////

defult()
function defult() {
    displayArea.classList.add("text-center");
    displayArea.innerHTML = `
        <div class="" id="emptyOption">
            <div class="empty-icon">
                <i class="fa-solid fa-user"></i>
            </div>
            <h6 class="">No contacts found</h6>
            <p class="">Click "Add Contact" to get started</p>
        </div>`;
    totalContacts.innerHTML = 0;
    contactsNum.innerHTML = `Manage and organize your 0 contacts`;
}



let contactList = [];
let favoritesList = [];
let emergencyList = [];
let currentindex = 0;

if (localStorage.getItem("allContacts")) {
    contactList = JSON.parse(localStorage.getItem("allContacts"));
    displayContact();
    displayFavorites();
    displayEmergency();
    updateCounters();

}

if (localStorage.getItem("favoriteContacts")) {
    favoritesList = JSON.parse(localStorage.getItem("favoriteContacts"));
}

if (localStorage.getItem("emergencyContacts")) {
    emergencyList = JSON.parse(localStorage.getItem("emergencyContacts"))
}


////////////////
/* Open Form */
//////////////

addContactBotton.addEventListener("click", function () {
    form.classList.remove("d-none")
});

/////////////////
/* Close Form */
///////////////

function closeForm() {
    form.classList.add("d-none")
};

closeFormBotton.addEventListener("click", closeForm);
cancelBotton.addEventListener("click", closeForm);


//////////////////
/* Add Contact */
////////////////

saveBotton.addEventListener("click", creatContact);
form.addEventListener("submit", function (e) {
    e.preventDefault()
});

function creatContact() {
    if (validationName() && validationNumber()) {
        let isDuplicate = contactList.some(contact => contact.phoneNumber === phoneNumberInput.value);
        if (isDuplicate) {
            Swal.fire({
                title: "Duplicate Phone Number",
                text: `A contact with this phone number already exists`,
                icon: "error"
            });
            return; // Stop the function here so the contact isn't added
        }
        let contact = {
            fullName: fullNameInput.value,
            phoneNumber: phoneNumberInput.value,
            email: emailInput.value,
            address: addressInput.value,
            group: groupInbut.value,
            note: noteInput.value,
            isFavorite: favoriteCheck.checked,
            isEmergency: emergencyCheck.checked
        }
        contactList.push(contact);
        localStorage.setItem("allContacts", JSON.stringify(contactList));
        Swal.fire({
            title: "Added",
            text: "Contact has been added sucssfully",
            icon: "success",
            draggable: true,
            showConfirmButton: false,
            timer: 1500

        });
    }
    else if (validationName() === false) {
        Swal.fire({
            title: "Missing Name",
            text: "Please enter a name for the contact!",
            icon: "error"
        });
        return;
    }
    else if (validationNumber() === false) {
        Swal.fire({
            title: "Missing Phone",
            text: "Please enter a phone number!",
            icon: "error"
        });
        return;
    }
    displayContact();
    displayFavorites();
    displayEmergency();
    updateCounters();
    clearForm();
    closeForm();
}

/////////////////
/* Clear Form */
///////////////

function clearForm() {
    fullNameInput.value = null;
    phoneNumberInput.value = null;
    emailInput.value = null;
    addressInput.value = null;
    groupInbut.value = null;
    noteInput.value = null;
    favoriteCheck.checked = false;
    emergencyCheck.checked = false;
}


//////////////////////
/* Display Contact */
////////////////////

function getFirstLetters(str) {
    let words = str.trim().split(" ");
    if (words.length === 1) {
        return words[0][0].toUpperCase();
    }
    return words[0][0].toUpperCase() + words[1][0].toUpperCase();
}

function toggleFavorite(index) {

    contactList[index].isFavorite = !contactList[index].isFavorite;

    localStorage.setItem("allContacts", JSON.stringify(contactList));

    displayContact();
    displayFavorites();
    updateCounters();
}

function toggleEmergency(index) {

    contactList[index].isEmergency = !contactList[index].isEmergency;

    localStorage.setItem("allContacts", JSON.stringify(contactList));

    displayContact();
    displayEmergency();
    updateCounters();
}

function displayContact() {
    let cartnona = "";
    for (let i = 0; i < contactList.length; i++) {
        cartnona += `
        <div class="col-12 col-lg-6">
        <div class="contact-card p-4">
        <!-- Header -->
        <div class="d-flex align-items-center gap-3 mb-4">
        <div class="avatar"> ${getFirstLetters(contactList[i].fullName)} </div>
        <div>
            <h5 class="mb-1 fw-semibold">${contactList[i].fullName}</h5>
            <div class="text-muted d-flex align-items-center gap-2">
            <span class="icon bg-primary-subtle text-primary">
            <i class="fa-solid fa-phone"></i>
            </span>
            <span>${contactList[i].phoneNumber}</span>
            </div>
        </div>
        </div>
        <!-- Email -->
        <div class="info-item mb-3 ${contactList[i].email === "" ? "d-none" : ""}" id="emailSpan">
        <span class="icon bg-purple">
            <i class="fa-solid fa-envelope"></i>
        </span>
        <span>${contactList[i].email}</span>
        </div>

        <!-- Address -->
        <div class="info-item mb-3 ${contactList[i].address === "" ? "d-none" : ""}" id ="addressSpan">
        <span class="icon bg-green">
            <i class="fa-solid fa-location-dot"></i>
        </span>
        <span>${contactList[i].address}</span>
        </div>

        <!-- Tag -->
        <span
        class="badge rounded-pill bg-success-subtle text-success px-3 py-2 ${contactList[i].group === "" ? "d-none" : ""}"
        id ="groupSpan"
        >
        ${contactList[i].group}
        </span>
        <hr />
        <!-- Actions -->
        <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex gap-2">
            <a class="action-btn bg-success-subtle text-success d-flex align-items-center justify-content-center" href="tel:${contactList[i].phoneNumber}">
            <i class="fa-solid fa-phone"></i>
            </a>
            <button class="action-btn bg-purple">
            <i class="fa-solid fa-envelope""></i>
            </button>
        </div>

        <div class="d-flex gap-3 text-muted fs-5">
    <i class="fa-star ${contactList[i].isFavorite ? 'fa-solid text-warning' : 'fa-regular'}"
    onclick="toggleFavorite(${i})"
    style="cursor:pointer">
    </i>

    <i class="fa-heart ${contactList[i].isEmergency ? 'fa-solid text-danger' : 'fa-regular'}"
    onclick="toggleEmergency(${i})"
    style="cursor:pointer">
    </i>            
    <i class="fa-solid fa-pen" onclick="showContactData(${i})"></i>
        <i class="fa-regular fa-trash-can" onclick="deleteContact(${i})"></i>
        </div>
        </div>
    </div>
    </div>`;
    }
    if (cartnona) {
        displayArea.classList.remove("text-center");
        displayArea.innerHTML = cartnona;
        totalContacts.innerHTML = contactList.length;
        contactsNum.innerHTML = `Manage and organize your ${contactList.length} contacts`;
    }
    else {
        displayArea.classList.add("text-center");
        displayArea.innerHTML = `
        <div class="" id="emptyOption">
            <div class="empty-icon">
                <i class="fa-solid fa-user"></i>
            </div>
            <h6 class="">No contacts found</h6>
            <p class="">Click "Add Contact" to get started</p>
        </div>`;
        totalContacts.innerHTML = 0;
        contactsNum.innerHTML = `Manage and organize your 0 contacts`;
    }

}

function displayFavorites() {
    let favorites = contactList.filter(c => c.isFavorite);
    let cartona = "";
    for (let contact of favorites) {
        cartona += `
        <div class="card1 border-0 shadow-sm rounded-3 p-2 mb-2">
            <div class="d-flex align-items-center gap-3">
                <div class="avatar bg-warning text-white fw-bold">
                    ${getFirstLetters(contact.fullName)}
                </div>
                <div>
                    <small class="fw-semibold">${contact.fullName}</small>
                    <small class="text-muted d-block">${contact.phoneNumber}</small>
                </div>
                <a href="tel:${contact.phoneNumber}" class="btn btn-success ms-auto">
                    <i class="fa-solid fa-phone"></i>
                </a>
            </div>
        </div>`;
    }

    favoriteDisplayAres.innerHTML = cartona || `<p class="text-muted text-center">No favorites yet</p>`;
}

function displayEmergency() {

    let emergency = contactList.filter(c => c.isEmergency);
    let cartona = "";

    for (let contact of emergency) {
        cartona += `
        <div class="card2 border-0 shadow-sm rounded-3 p-2 mb-2">
            <div class="d-flex align-items-center gap-3">
                <div class="avatar bg-danger text-white fw-bold">
                    ${getFirstLetters(contact.fullName)}
                </div>
                <div>
                    <small class="fw-semibold">${contact.fullName}</small>
                    <small class="text-muted d-block">${contact.phoneNumber}</small>
                </div>
                <a href="tel:${contact.phoneNumber}" class="btn btn-danger ms-auto">
                    <i class="fa-solid fa-phone"></i>
                </a>
            </div>
        </div>`;
    }

    emergencyDisplayAres.innerHTML = cartona || `<p class="text-muted text-center">No emergency contacts</p>`;
}

/////////////////////
/* Delete Contact */
///////////////////

function deleteContact(index) {
    Swal.fire({
        title: "Are you sure?",
        text: `Are you sure you want to delete ${contactList[index].fullName}? This action cannot be undone`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#606773",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
                showConfirmButton: false,
                timer: 1500
            });
            contactList.splice(index, 1);
            localStorage.setItem("allContacts", JSON.stringify(contactList));
            displayContact();
            displayFavorites();
            displayEmergency();
            updateCounters();
        }
    });
}
function updateCounters() {
    totalContacts.innerHTML = contactList.length;
    document.getElementById("favoriteCount").innerHTML =
        contactList.filter(c => c.isFavorite).length;

    document.getElementById("emergencyCount").innerHTML =
        contactList.filter(c => c.isEmergency).length;
}



/////////////////////
/* search Contact */
///////////////////


searchInput.addEventListener("input", searchContact)

function searchContact() {
    let term = searchInput.value
    let cartnona = "";
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].fullName.toLowerCase().includes(term.toLowerCase()) || contactList[i].email.toLowerCase().includes(term.toLowerCase()) || contactList[i].phoneNumber.toLowerCase().includes(term.toLowerCase())) {
            cartnona += `
        <div class="col-12 col-lg-6">
        <div class="contact-card p-4">
        <!-- Header -->
        <div class="d-flex align-items-center gap-3 mb-4">
        <div class="avatar"> ${getFirstLetters(contactList[i].fullName)} </div>
        <div>
            <h5 class="mb-1 fw-semibold">${contactList[i].fullName}</h5>
            <div class="text-muted d-flex align-items-center gap-2">
            <span class="icon bg-primary-subtle text-primary">
            <i class="fa-solid fa-phone"></i>
            </span>
            <span>${contactList[i].phoneNumber}</span>
            </div>
        </div>
        </div>
        <!-- Email -->
        <div class="info-item mb-3 ${contactList[i].email === "" ? "d-none" : ""}" id="emailSpan">
        <span class="icon bg-purple">
            <i class="fa-solid fa-envelope"></i>
        </span>
        <span>${contactList[i].email}</span>
        </div>

        <!-- Address -->
        <div class="info-item mb-3 ${contactList[i].address === "" ? "d-none" : ""}" id ="addressSpan">
        <span class="icon bg-green">
            <i class="fa-solid fa-location-dot"></i>
        </span>
        <span>${contactList[i].address}</span>
        </div>

        <!-- Tag -->
        <span
        class="badge rounded-pill bg-success-subtle text-success px-3 py-2 ${contactList[i].group === "" ? "d-none" : ""}"
        id ="groupSpan"
        >
        ${contactList[i].group}
        </span>
        <hr />
        <!-- Actions -->
        <div class="d-flex justify-content-between align-items-center">
        <div class="d-flex gap-2">
            <a class="action-btn bg-success-subtle text-success d-flex align-items-center justify-content-center" href="tel:${contactList[i].phoneNumber}">
            <i class="fa-solid fa-phone"></i>
            </a>
            <button class="action-btn bg-purple">
            <i class="fa-solid fa-envelope""></i>
            </button>
        </div>

        <div class="d-flex gap-3 text-muted fs-5">
    <i class="fa-star ${contactList[i].isFavorite ? 'fa-solid text-warning' : 'fa-regular'}"
    onclick="toggleFavorite(${i})"
    style="cursor:pointer">
    </i>

    <i class="fa-heart ${contactList[i].isEmergency ? 'fa-solid text-danger' : 'fa-regular'}"
    onclick="toggleEmergency(${i})"
    style="cursor:pointer">
    </i>            
    <i class="fa-solid fa-pen" onclick="showContactData(${i})"></i>
        <i class="fa-regular fa-trash-can" onclick="deleteContact(${i})"></i>
        </div>
        </div>
    </div>
    </div>`;
        }
    }
    if (cartnona) {
        displayArea.classList.remove("text-center");
        displayArea.innerHTML = cartnona;
    }
    else {
        displayArea.classList.add("text-center");
        displayArea.innerHTML = `
        <div class="" id="emptyOption">
            <div class="empty-icon">
                <i class="fa-solid fa-user"></i>
            </div>
            <h6 class="">No contacts found</h6>
            <p class="">Click "Add Contact" to get started</p>
        </div>`;
    }
}


///////////////////
/* Edit Contact */
/////////////////

function showContactData(index) {

    currentindex = index
    form.classList.remove("d-none");
    fullNameInput.value = contactList[index].fullName;
    phoneNumberInput.value = contactList[index].phoneNumber;
    emailInput.value = contactList[index].email;
    addressInput.value = contactList[index].address;
    groupInbut.value = contactList[index].group;
    noteInput.value = contactList[index].note;
    favoriteCheck.checked = contactList[index].isFavorite;
    emergencyCheck.checked = contactList[index].isEmergency;
    saveBotton.classList.add("d-none");
    updateBotton.classList.remove("d-none");
}

updateBotton.addEventListener("click", updateContactData);

function updateContactData() {
    // let oldContact = contactList[currentindex];
    let isDuplicate = contactList.some((contact, index) => {
        return contact.phoneNumber === phoneNumberInput.value && index !== currentindex;
    });

    if (isDuplicate) {
        Swal.fire({
            title: "Number already exists",
            text: "This phone number is already assigned to another contact!",
            icon: "error"
        });
        return; // Stop the update
    }
    let contact = {
        fullName: fullNameInput.value,
        phoneNumber: phoneNumberInput.value,
        email: emailInput.value,
        address: addressInput.value,
        group: groupInbut.value,
        note: noteInput.value,
        isFavorite: favoriteCheck.checked,
        isEmergency: emergencyCheck.checked
    }
    contactList.splice(currentindex, 1, contact);
    localStorage.setItem("allContacts", JSON.stringify(contactList));
    displayContact();
    displayFavorites();
    displayEmergency();
    updateCounters();
    clearForm();
    Swal.fire({
        title: "Updated",
        text: "Contact has been updated sucssfully",
        icon: "success",
        draggable: true,
        showConfirmButton: false,
        timer: 1500
    });
    closeForm();
    saveBotton.classList.remove("d-none");
    updateBotton.classList.add("d-none");
}

////////////////////////////
/* Validations of inputs */
//////////////////////////

/* Name validation */

fullNameInput.addEventListener("input", validationName)

function validationName() {
    let regex = /^[a-zA-Z][a-zA-Z ]{2,50}$/
    let text = fullNameInput.value;
    let contactNameErrorMsg = document.getElementById("contactNameErrorMsg");

    if (regex.test(text)) {
        contactNameErrorMsg.classList.add("d-none");
        return true;
    }
    else {
        contactNameErrorMsg.classList.remove("d-none");
        return false;
    }
}

/* Number validation */

phoneNumberInput.addEventListener("input", validationNumber)

function validationNumber() {

    let regex = /^01[0125][0-9]{8}$/g
    let text = phoneNumberInput.value;
    let contactPhoneErrorMsg = document.getElementById("contactPhoneErrorMsg");

    if (regex.test(text)) {
        contactPhoneErrorMsg.classList.add("d-none");
        return true;
    }
    else {
        contactPhoneErrorMsg.classList.remove("d-none");
        return false;
    }
}

/* Email validation */

emailInput.addEventListener("input", validationEmail);

function validationEmail() {

    let regex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm
    let text = emailInput.value;
    let contactEmailErrorMsg = document.getElementById("contactEmailErrorMsg");

    if (regex.test(text)) {
        contactEmailErrorMsg.classList.add("d-none");
        return true;
    }
    else {
        contactEmailErrorMsg.classList.remove("d-none");
        return false;
    }
}




