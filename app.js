// =================================
// SportZone App JavaScript
// =================================


// ===============================
// CART
// ===============================


let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];




// კალათის რაოდენობა

function updateCartCount(){

    const cartCount = document.getElementById("cartCount");


    if(cartCount){

        cartCount.textContent = cart.length;

    }

}




// პროდუქტის დამატება

function addToCart(product){


    cart.push(product);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(
        product.name + " დაემატა კალათაში 🛒"
    );

}




// პროდუქტის წაშლა

function removeFromCart(index){


    cart.splice(index,1);


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    location.reload();

}





// ===============================
// FAVORITES
// ===============================


let favorites = JSON.parse(
    localStorage.getItem("favorites")
) || [];





function addFavorite(product){


    favorites.push(product);


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    alert(
        "დაემატა ფავორიტებში ❤️"
    );

}





// ===============================
// SEARCH
// ===============================


function searchProducts(){


    const input =
    document.getElementById("searchInput");


    if(!input) return;



    let value =
    input.value.toLowerCase();



    const products =
    document.querySelectorAll(".product");



    products.forEach(product=>{


        let name =
        product.querySelector("h3")
        .textContent
        .toLowerCase();



        if(name.includes(value)){


            product.style.display="block";


        }

        else{


            product.style.display="none";


        }


    });


}





// ===============================
// PAGE LOAD
// ===============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    updateCartCount();



    // მხოლოდ კალათის ღილაკები

    const cartButtons =
    document.querySelectorAll(
        ".add-cart"
    );



    cartButtons.forEach(button=>{


        button.addEventListener(
        "click",
        ()=>{


            const box =
            button.closest(".product");



            const product={


                name:
                box.querySelector("h3").textContent,


                price:
                box.querySelector("p").textContent,


                image:
                box.querySelector("img").src


            };



            addToCart(product);


        });


    });



});

function toggleMenu(){

    const menu = document.getElementById("navMenu");

    menu.classList.toggle("active");

}
/*რესპონს*/
