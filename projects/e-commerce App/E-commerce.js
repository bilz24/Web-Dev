let getvalue = document.querySelector('#Products')
fetch('https://fakestoreapi.com/products')
    .then((data) => data.json())
    .then((posts) =>{
        posts.map((post) =>{
            getvalue.innerHTML += `
            <div class="card" style="width: 18rem;">
        <img src="${post.image}" class="card-img-top" alt="Product Image">
        <div class="card-body">
        <h3 class="card-title">${post.title}</h3>
        <h5 class="card-title">${post.category}</h5>
        <p class="card-title">${post.description}</p>
        <h4 class="card-title">${post.title}</h4>
        <a onclick="addcart()" href="#" class="btn btn-primary">Add to cart</a>
        </div>
    </div>
            `
        })
    })
    .catch((err) => {
        console.log(err);
    })

function addcart() {
    Swal.fire({
        title: 'Product Added',
        text: 'Product has been added to your cart',
        icon: 'success',
        confirmButtonText: 'OK'
    })
}