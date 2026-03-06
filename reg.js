let selectedRole = "labour";

function selectRole(role){
    selectedRole = role;

    const buttons = document.querySelectorAll(".role-btn");
    buttons.forEach(btn => btn.classList.remove("active"));

    if(role === "labour") buttons[0].classList.add("active");
    else buttons[1].classList.add("active");

    document.getElementById("skillsGroup").style.display =
        role === "labour" ? "block" : "none";
}

document.getElementById("registerForm").addEventListener("submit", function(e){
    e.preventDefault();

    let formData = new FormData();

    formData.append("role", selectedRole);
    formData.append("name", document.getElementById("name").value);
    formData.append("mobile", document.getElementById("mobile").value);
    formData.append("location", document.getElementById("location").value);
    formData.append("password", document.getElementById("password").value);
    formData.append("skill", document.getElementById("skills").value);
    formData.append("idProof", document.getElementById("idProof").files[0]);

    fetch("api/register.php",{
        method:"POST",
        body:formData
    })
    .then(res => res.text())
    .then(data => {
        console.log(data);

        if(data.trim() === "success"){
            alert("Registration Successful");
            window.location.href = "home.html";
        }else{
            alert("Registration Failed : " + data);
        }
    });
});
