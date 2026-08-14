// script.js
const form = document.getElementById("dataForm");
const input = document.getElementById("dataInput");
const message = document.getElementById("message");
const recordList = document.getElementById("recordList");

// Simulated cloud storage (persistent using localStorage)
let records = JSON.parse(localStorage.getItem("records")) || [];

form.addEventListener("submit", function(event) {
  event.preventDefault();
  const newRecord = input.value.trim();

  // Validation: prevent empty or invalid entries
  if (newRecord === "") {
    message.textContent = "❌ Invalid entry. Please enter data.";
    message.style.color = "red";
    return;
  }

  // Deduplication: check if record already exists
  if (records.includes(newRecord.toLowerCase())) {
    message.textContent = `⚠️ Duplicate detected! "${newRecord}" already exists.`;
    message.style.color = "orange";
  } else {
    records.push(newRecord.toLowerCase());
    localStorage.setItem("records", JSON.stringify(records)); // save to simulated cloud
    message.textContent = `✅ "${newRecord}" saved successfully!`;
    message.style.color = "green";
    updateRecordList();
  }

  input.value = "";
});

// Update UI with stored records
function updateRecordList() {
  recordList.innerHTML = "";
  records.forEach(record => {
    const li = document.createElement("li");
    li.textContent = record;
    recordList.appendChild(li);
  });
}

// Initialize list on page load
updateRecordList();
