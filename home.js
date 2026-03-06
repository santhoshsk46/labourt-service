let selectedRole = "labour";


function selectRole(role) {
  selectedRole = role;
  const buttons = document.querySelectorAll(".role-btn");
  buttons.forEach(btn => btn.classList.remove("active"));

  if(role==='labour') buttons[0].classList.add("active");
  else if(role==='employer') buttons[1].classList.add("active");
  else if(role==='admin') buttons[2].classList.add("active");
}

document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    const email = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if(email === "" || password === ""){
        message.style.color = "red";
        message.textContent = "Please fill all fields!";
        return;
    }

    message.style.color = "green";
    message.textContent = `Logging in as ${selectedRole}...`;

    // Demo redirect after 1 sec
    setTimeout(() => {
        if(selectedRole==='labour') window.location.href="labourdas.html";
        if(selectedRole==='employer') window.location.href="empdas.html";
        if(selectedRole==='admin') window.location.href="admdas.html";
    }, 1000);
});

