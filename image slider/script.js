let images = [
    "https://i.pinimg.com/736x/b4/d1/fa/b4d1facda02618132f33665c95e69d87.jpg",
    "https://i.pinimg.com/736x/66/a1/19/66a119b08e42879c32d451c2cad4d463.jpg",
    "https://i.pinimg.com/736x/c8/70/0e/c8700effcd79ed32217f02922d218c80.jpg",
    "https://i.pinimg.com/736x/57/fb/85/57fb85ebd295986d61ce6eff99777a80.jpg"
];
let currentImage = 0;
function showImage() {
document.getElementById("sliderImage").src = images[currentImage];
}
function nextImage() {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    showImage();
}
function previousImage() {
 currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }
    showImage();
}
