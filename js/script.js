const main = document.querySelector('.main');

fetch("https://jsonplaceholder.typicode.com/photos").then((response) => response.json()).then((data) => renderData(data)).catch((error) => {
    console.log(error);

})


function renderData(item) {
    const newArr = item.slice(0, 50);
    const fragment = new DocumentFragment();

    newArr.map((pro) => {
        console.log(pro);

        const box = document.createElement('div');
        box.classList.add("box");

        const image = document.createElement('img');
        image.src = pro.url;
        image.alt = pro.title;

        const id = document.createElement('h2');
        id.textContent = pro.id;

        const title = document.createElement('p');
        title.textContent = pro.title;

        fragment.append(image, id, title);
        box.appendChild(fragment)
        main.appendChild(box);
    })
}



// async function getData() {

//     try {
//         const response = await fetch("https://fakestoreapi.com/products");
//         const data = await response.json();
//         console.log(data);
//     } catch (error) {
//         const err = new Error("To'xta serverda muammo bor keyinroq urunib ko'r");
//         console.log(err);
//     }

// }

// getData()


const name = "Ozodbek";
console.log("hello Hasan");