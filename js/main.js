var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescriptionInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");


var searchInput = document.getElementById("searchInput")




var currentIndex = 0;

var productlist = [];



if (localStorage.getItem("productContainer") !== null) {

    productlist = JSON.parse(localStorage.getItem("productContainer"))


    displayProduct();

}


function addProduct() {

    if (
        validationInputs(productNameInput , "msgName"),
        validationInputs(productPriceInput , "msgPrice"),
        validationInputs(productCategory , "msgCategory"),
        validationInputs(productDescriptionInput , "msgDescription"),
        validationInputs(productImageInput , "msgImage")   
             
        
        ) {

        var product = {

            name: productNameInput.value.trim(),
            price: productPriceInput.value,
            category: productCategoryInput.value.trim(),
            description: productDescriptionInput.value.trim(),
            image: productImageInput.files[0] ? `images/${productImageInput.files[0].name}` : "images/food.jpg",

        };

        productlist.push(product);

        localStorage.setItem("productContainer", JSON.stringify(productlist))



        displayProduct();

        console.log(productlist)

        clearForm();
    }


}


function clearForm() {


    productNameInput.value = null;
    productPriceInput.value = null;
    productCategoryInput.value = null;
    productDescriptionInput.value = null;
    productImageInput.value = null;


    productNameInput.classList.remove("is-valid")
    productNameInput.classList.remove("is-invalid")


    productPriceInput.classList.remove("is-valid")
    productPriceInput.classList.remove("is-invalid")

    productCategoryInput.classList.remove("is-valid")
    productCategoryInput.classList.remove("is-invalid")

    productDescriptionInput.classList.remove("is-valid")
    productDescriptionInput.classList.remove("is-invalid")

    productImageInput.classList.remove("is-valid")
    productImageInput.classList.remove("is-invalid")

    let preview = document.getElementById("previewImage");
    preview.src = "";
    preview.classList.add("d-none");
}





function deleteItem(index) {

    productlist.splice(index, 1);
    localStorage.setItem("productContainer", JSON.stringify(productlist))


    displayProduct()
}






function displayProduct() {


    var term = searchInput.value;



    var cartona = "";

    for (var i = 0; i < productlist.length; i++) {

        if (productlist[i].name.toLowerCase().includes(term.toLowerCase())) {

            cartona += createCols(i)

        }
    }

    document.getElementById("rowData").innerHTML = cartona;


}


function escapeHtml(value) {
    return String(value === undefined || value === null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function createCols(i) {

    var product = productlist[i];
    var term = searchInput.value.trim();
    var safeName = escapeHtml(product.name);
    var highlightedName = safeName;

    if (term) {
        highlightedName = safeName.replace(
            new RegExp(escapeRegExp(term), 'gi'),
            (match) => `<span class="bg-info">${match}</span>`
        );
    }

    return `
    <div class="col-md-3 my-2">

          <div class="card h-100">
            <img height="270px" class="card-img-top" src="${escapeHtml(product.image)}" alt="${safeName}">
            <div class="card-body text-center">

              <span class="badge bg-info">ID: ${i + 1}</span>
              <h3 class="card-title">  ${highlightedName} </h3>
              <p class="card-text"> ${escapeHtml(product.price)}</p>
              <p class="card-text"> ${escapeHtml(product.category)}</p>
              <p class="card-text"> ${escapeHtml(product.description)}</p>
            </div>

            <div class="card-footer text-center"> 
              <button onclick="setUpdateInfo(${i})" type="button" class="btn btn-outline-warning "><i class="fa-regular fa-pen-to-square"></i></button>
             
             
              <button onclick="deleteItem(${i})" type="button" class="btn btn-outline-danger "><i class="fa-solid fa-trash-can"></i></button>
            </div>


          </div>

        </div>
    
    `
}


function setUpdateInfo(index) {
    //productlist[index]

    currentIndex = index;

    var previewImage = document.getElementById("previewImage")

    productNameInput.value = productlist[index].name;
    productPriceInput.value = productlist[index].price;
    productCategoryInput.value = productlist[index].category;
    productDescriptionInput.value = productlist[index].description;


    previewImage.src = productlist[index].image;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
    btnAdd.classList.add("d-none")
    btnUpdate.classList.remove("d-none")
    previewImage.classList.remove("d-none")




}


function updateProduct() {


    if (
        
        validationInputs(productNameInput , "msgName"),
        validationInputs(productPriceInput , "msgPrice"),
        validationInputs(productCategory , "msgCategory"),
        validationInputs(productDescriptionInput , "msgDescription"),
        validationInputs(productImageInput , "msgImage")
        
        ) {

        var product = {

            name: productNameInput.value,
            price: productPriceInput.value,
            category: productCategoryInput.value,
            description: productDescriptionInput.value,
            image: productImageInput.files[0] ? `images/${productImageInput.files[0].name}` : "images/food.jpg",

        };


        productlist.splice(currentIndex, 1, product)

        localStorage.setItem("productContainer", JSON.stringify(productlist))


        displayProduct()


        btnAdd.classList.remove("d-none")
        btnUpdate.classList.add("d-none")
        previewImage.classList.add("d-none")


        clearForm()
    }

}






// function validationName() {

//     var regex = /^[a-zA-Z][a-zA-Z0-9_ ]{2,19}$/;
//     var text = productNameInput.value.trim();

//     var msgName = document.getElementById("msgName");

//     if (regex.test(text)) {
//         productNameInput.classList.add("is-valid")
//         productNameInput.classList.remove("is-invalid")
//         msgName.classList.add("d-none");

//         return true;
//     }
//     else {
//         productNameInput.classList.add("is-invalid")
//         productNameInput.classList.remove("is-valid")
//         msgName.classList.remove("d-none")

//         return false

//     }
// }




// function validationPrice() {

//     var regex = /^\d{1,10}(\.\d{1,2})?$/;
//     var price = productPriceInput.value.trim();

//     var msgPrice = document.getElementById("msgPrice");

//     if (regex.test(price)) {
//         productPriceInput.classList.add("is-valid")
//         productPriceInput.classList.remove("is-invalid")
//         msgPrice.classList.add("d-none");

//         return true;
//     }
//     else {
//         productNameInput.classList.add("is-invalid")
//         productNameInput.classList.remove("is-valid")
//         msgPrice.classList.remove("d-none")

//         return false

//     }
// }


// function validationCategory() {

//     var regex = /^(tv|screens|mobile|electronic)$/i;

//     var text = productCategoryInput.value.trim();

//     if (regex.test(text) == true) {
//         productCategoryInput.classList.add("is-valid");
//         productCategoryInput.classList.remove("is-invalid");
//         msgCategory.classList.add("d-none");

//         return true;
//     }
//     else {
//         productCategoryInput.classList.add("is-invalid");
//         productCategoryInput.classList.remove("is-valid");
//         msgCategory.classList.remove("d-none")


//         return false;
//     }
// }


// function validationDescription() {


//     var msgDescription = document.getElementById("msgDescription");
//    var text = productDescriptionInput.value;
//     var regex= /^.{3,}$/m;
//     if (regex.test(text)) {
//         productDescriptionInput.classList.remove("is-invalid");
//         productDescriptionInput.classList.add("is-valid");
//         msgDescription.classList.add("d-none");

//         return true;
//     } else {
//         productDescriptionInput.classList.add("is-invalid");
//         productDescriptionInput.classList.remove("is-valid");
//         msgDescription.classList.remove("d-none")


//         return false;
//     }
// }


// function validationImage() {

//     var msgImage = document.getElementById("msgImage");
//    var text = productImageInput.value;
//     var regex= /^.{1,}\.(jpg|png|avif|jpeg|svg)$/m;
//     if (regex.test(text)) {
//         productImageInput.classList.remove("is-invalid");
//         productImageInput.classList.add("is-valid");
//         msgDescription.classList.add("d-none");

//         return true;
//     } else {
//         productImageInput.classList.add("is-invalid");
//         productImageInput.classList.remove("is-valid");
//         msgImage.classList.remove("d-none")


//         return false;
//     }

// }



function validationInputs(element, msgId) {

    var regex = {

        productName: /^[a-zA-Z][a-zA-Z0-9_ ]{2,19}$/,
        productPrice: /^\d{1,10}(\.\d{1,2})?$/,
        productCategory: /^(tv|screens|mobile|electronic)$/i,
        productDescription: /^.{3,}$/m,
        productImage: /^.{1,}\.(jpg|png|avif|jpeg|svg)$/m


    };
    var text = element.value.trim();

    var msg = document.getElementById(msgId);

    if (regex[element.id].test(text) == true) {
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
        msg.classList.add("d-none");

        return true;
    }
    else {
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
        msg.classList.remove("d-none")

        return false

    }
}


function previewImg(input) {
    let preview = document.getElementById("previewImage");

    if (input.files && input.files[0]) {
        preview.src = URL.createObjectURL(input.files[0]);
    }
}