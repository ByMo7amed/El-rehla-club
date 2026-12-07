const selectEl = document.getElementById("event");
if (selectEl){
  const pre = new URLSearchParams(window.location.search).get("event");
  if (pre) selectEl.value = pre;
}

// Show error helper
function showError(fieldId, msg){
  document.getElementById(fieldId).classList.add("invalid");
  document.getElementById(fieldId + "Error").textContent = msg;
}
function clearErrors(){
  document.querySelectorAll(".error").forEach(e => e.textContent = "");
  document.querySelectorAll("input, select").forEach(i => i.classList.remove("invalid"));
}

// Submit handler
const form = document.getElementById("registerForm");
if (form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    clearErrors();

    const name  = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const eventId = selectEl.value;
    let valid = true;

    if (name.length < 3){
      showError("name", "Name must be at least 3 characters.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      showError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!/^01[0-9]{9}$/.test(phone)){
      showError("phone", "Phone must be 11 digits starting with 01.");
      valid = false;
    }
    if (!eventId){
      showError("event", "Please select an event.");
      valid = false;
    }

    if (!valid) return;

    // Prepare data
    const registration = {
      name, email, phone,
      eventId: parseInt(eventId),
      eventTitle: selectEl.selectedOptions[0].dataset.title,
      createdAt: new Date().toISOString()
    };

    try {
      saveRegistration(registration);
      document.getElementById("successMsg").classList.remove("hidden");
      form.reset();
      setTimeout(() => document.getElementById("successMsg").classList.add("hidden"), 5000);
    } catch (err){
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  });
}

function saveRegistration(data){
  const all = JSON.parse(localStorage.getItem("registrations") || "[]");
  all.push(data);
  localStorage.setItem("registrations", JSON.stringify(all));
}