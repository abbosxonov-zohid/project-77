const input = document.getElementById("input");
const deleteBtn = document.getElementById("delete-btn");
const addBtn = document.getElementById("addBtn");
const result = document.getElementById("result");

let notes = [];

function renderNotes() {
  result.innerHTML = "";

  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.textContent = note;
    div.classList.add("note")

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.classList.add("delete-btn")

    btn.addEventListener("click", () => {
      deleteNote(index);
    });

    div.appendChild(btn);
    result.appendChild(div);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  saveToLocalStorage();
  renderNotes();
}

function saveToLocalStorage() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

window.addEventListener("DOMContentLoaded", () => {
  const savedNotes = localStorage.getItem("notes");

  if (savedNotes) {
    notes = JSON.parse(savedNotes);
    renderNotes();
  }
});

addBtn.addEventListener("click", () => {
  let value = input.value;
  if (!value.trim()) return;
  notes.push(value);

  saveToLocalStorage();
  renderNotes();

  input.value = "";
});
