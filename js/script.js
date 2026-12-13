
const textarea = document.getElementById("message");
const count = document.getElementById("count");
const status = document.getElementById("status");

const limit = 150;

function updateCounter() {
  const characters = textarea.value.length;

  count.textContent = `${characters} / ${limit}`;

  if (characters > limit) {
    count.classList.add("exceeded");
    status.textContent = "You have exceeded the limit!";
  } else {
    count.classList.remove("exceeded");
    status.textContent = `Maximum: ${limit} characters`;
  }
}

textarea.addEventListener("input", updateCounter);
