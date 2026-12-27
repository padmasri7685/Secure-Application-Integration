// Change this URL if your API is hosted somewhere else.
const API_BASE = "http://localhost:5000/api";
const list = document.querySelector("#internship-list");
const statusText = document.querySelector("#internship-status");
const retryButton = document.querySelector("#retry-button");
const select = document.querySelector("#internship-select");
const form = document.querySelector("#application-form");
const formStatus = document.querySelector("#form-status");
const submitButton = document.querySelector("#submit-button");

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

async function loadInternships() {
  statusText.textContent = "Loading internships…";
  retryButton.hidden = true;
  list.replaceChildren();
  try {
    const response = await fetch(`${API_BASE}/internships`);
    if (!response.ok) throw new Error("Unable to load internships");
    const records = await response.json();
    if (!records.length) {
      statusText.textContent = "No internships are available right now.";
      return;
    }
    statusText.textContent = `${records.length} internship(s) available.`;
    records.forEach(item => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `<h3>${escapeText(item.title)}</h3>
        <p><strong>Company:</strong> ${escapeText(item.company)}</p>
        <p><strong>Location:</strong> ${escapeText(item.location)}</p>
        <p>${escapeText(item.description)}</p>`;
      list.appendChild(card);
      const option = document.createElement("option");
      option.value = item.id;
      option.textContent = `${item.title} — ${item.company}`;
      select.appendChild(option);
    });
  } catch (error) {
    statusText.textContent = "Could not connect to the API. Check that the backend is running.";
    retryButton.hidden = false;
  }
}
retryButton.addEventListener("click", loadInternships);

form.addEventListener("submit", async event => {
  event.preventDefault();
  formStatus.textContent = "";
  if (!form.reportValidity()) return;

  const data = Object.fromEntries(new FormData(form).entries());
  submitButton.disabled = true;
  submitButton.textContent = "Submitting…";
  try {
    const response = await fetch(`${API_BASE}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Application could not be submitted.");
    formStatus.textContent = "Application submitted successfully!";
    form.reset();
  } catch (error) {
    formStatus.textContent = error.message || "Network error. Please try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit Application";
  }
});
loadInternships();
