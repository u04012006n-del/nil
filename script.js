function openPopup1() {
  document.getElementById("popup1").style.display = "flex";
}

function goToPopup2() {
  document.getElementById("popup1").style.display = "none";
  document.getElementById("popup2").style.display = "flex";
}

// Popup 2 → Popup 3 with dynamic text
function goToPopup3(message) {
  document.getElementById("popup2").style.display = "none";
  document.getElementById("popup3").style.display = "flex";

  document.getElementById("popup3-text").innerText = message;
}

// Popup 3 → Popup 4
function goToPopup4() {
  document.getElementById("popup3").style.display = "none";
  document.getElementById("popup4").style.display = "flex";
}

// New function for final redirect
function finishAndGo() {
  window.location.href = "page5.html";
}

// Close everything
function closeAll() {
  document.getElementById("popup1").style.display = "none";
  document.getElementById("popup2").style.display = "none";
  document.getElementById("popup3").style.display = "none";
  document.getElementById("popup4").style.display = "none";
}

// Click outside to close
document.querySelectorAll(".popup").forEach(popup => {
  popup.addEventListener("click", function (e) {
    if (e.target === this) {
      this.style.display = "none";
    }
  });
});
