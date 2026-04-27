function openModal(image){

  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImage");
  const modalText = document.getElementById("modalText");

  modal.classList.add("show");

  modalImg.src = image.src;

  //This is meant to pull description including price and keep formatting properly
  modalText.innerHTML =
    image.parentElement.querySelector(".description").innerHTML;

}

function closeModal(){

  const modal = document.getElementById("imageModal");

  modal.classList.remove("show");

}