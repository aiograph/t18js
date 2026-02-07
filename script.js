// task 1
console.log("TASK 1");

const categories = document.querySelector('#categories');
const categoryItems = categories.querySelectorAll('ul');

console.log(`Number of categories: ${categoryItems.length}`);

categoryItems.forEach(category => {
    const categoryName = category.querySelector('h2').textContent;
    const itemsCount = category.querySelectorAll('li').length;
    console.log(`Category: ${categoryName}`);
    console.log(`Elements: ${itemsCount}`);
});



// task 2

const ingredients = [
    'Картопля',
    'Гриби',
    'Часник',
    'Помідори',
    'Зелень',
    'Приправи',
];

const ingredientsList = document.querySelector('#ingredients');

const ingredientItems = ingredients.map(ingredient => {
    const listItem = document.createElement('li');
    listItem.textContent = ingredient;
    return listItem;
});

ingredientsList.append(...ingredientItems);



// task 3

const images = [
    {
        url:
        'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'White and Black Long Fur Cat',
    },
    {
        url:
        'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
    },
    {
        url:
        'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
        alt: 'Group of Horses Running',
    }
];

const gallery = document.querySelector('#gallery');
gallery.style.listStyleType = 'none';
gallery.style.display = 'flex';
gallery.style.maxWidth = '1000px'
gallery.style.width = '100%'
gallery.style.margin = '0 auto'
gallery.style.justifyContent = 'space-between'

const galleryImages = images.map(image => {
    const liItem = document.createElement('li');
    const imgItem = document.createElement('img');
    imgItem.src = image.url;
    imgItem.alt = image.alt;
    imgItem.style.maxWidth = '300px';
    liItem.append(imgItem);
    return liItem;
});

gallery.append(...galleryImages);



//task 4

const counterValue = {
    value: 0,
    increment() {
        this.value += 1;
    },
    decrement() {
        this.value -= 1;
    },
};

const decrementBtn = document.querySelector('#dec');
const incrementBtn = document.querySelector('#inc');
const valueDisplay = document.querySelector('#counter');

decrementBtn.addEventListener('click', () => {
    counterValue.decrement();
    valueDisplay.textContent = counterValue.value;
});

incrementBtn.addEventListener('click', () => {
    counterValue.increment();
    valueDisplay.textContent = counterValue.value;
});