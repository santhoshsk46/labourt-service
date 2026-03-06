let jobs = [];
let completedJobs = 0;

const labourers = [
 {
  id:1,name:"Ravi",skill:"Mason",location:"Chennai",
  wage:800,experience:5,about:"Expert Mason",
  rating:4.2,ratingsCount:5,available:true
 },
 {
  id:2,name:"Kumar",skill:"Electrician",location:"Bangalore",
  wage:900,experience:7,about:"Certified Electrician",
  rating:4.6,ratingsCount:8,available:true
 }
];

function showSection(id){
 document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
 document.getElementById(id).classList.add('active');
}

function updateDashboard(){
 document.querySelector("#jobCount strong").innerText=jobs.length;
 document.querySelector("#completedCount strong").innerText=completedJobs;
}

/* JOB POST */
workForm.addEventListener("submit",e=>{
 e.preventDefault();
 jobs.push({
  id:Date.now(),
  title:jobTitle.value,
  desc:jobDesc.value,
  budget:jobBudget.value,
  date:jobDate.value,
  skill:jobSkill.value,
  status:"Open",
  labourer:null
 });
 renderJobs();
 updateDashboard();
 e.target.reset();
});

/*-----------------*/
function applySearch() {
    const skill = skillFilter.value.toLowerCase();
    const location = locationFilter.value.toLowerCase();
    const wage = wageFilter.value;

    const filtered = labourers.filter(l =>
        (!skill || l.skill.toLowerCase().includes(skill)) &&
        (!location || l.location.toLowerCase().includes(location)) &&
        (!wage || l.wage <= wage)
    );

    renderLabourers(filtered);
}

// Attach listeners ONCE
["skillFilter", "locationFilter", "wageFilter"].forEach(id => {
    document.getElementById(id).addEventListener("input", applySearch);
});


function renderLabourers(list) {
    labourList.innerHTML = "";
    list.forEach(l => {
        labourList.innerHTML += `
            <div class="labour-card">
                <h3>${l.name}</h3>
                <p>${l.skill} • ${l.location}</p>
                <p>⭐ ${l.rating.toFixed(1)} (${l.ratingsCount})</p>
                <button onclick="viewProfile(${l.id})">View Profile</button>
            </div>
        `;
    });
}



function clearFilters() {
    document.getElementById("skillFilter").value = "";
    document.getElementById("locationFilter").value = "";
    document.getElementById("wageFilter").value = "";

    // IMPORTANT: re-render full labour list
    renderLabourers(labourers);
}





/* JOB LIST */
function renderJobs(){
 jobList.innerHTML="";
 jobs.forEach(j=>{
  jobList.innerHTML+=`
   <div class="job-card">
    <h3>${j.title}</h3>
    <p>${j.desc}</p>
    <p>₹${j.budget} • ${j.skill}</p>
    <div class="status">Status: ${j.status}</div>
    ${j.status==="In Progress"?`<button onclick="completeJob(${j.id})">Mark Completed</button>`:""}
   </div>`;
 });
}

/* LABOURERS */
function renderLabourers(list){
 labourList.innerHTML="";
 list.forEach(l=>{
  labourList.innerHTML+=`
   <div class="labour-card">
    <h3>${l.name}</h3>
    <p>${l.skill} • ${l.location}</p>
    <p>⭐ ${l.rating.toFixed(1)} (${l.ratingsCount})</p>
    <button onclick="viewProfile(${l.id})">View Profile</button>
   </div>`;
 });
}

/* PROFILE */
function viewProfile(id){
 const l=labourers.find(x=>x.id===id);
 modalData.innerHTML=`
  <h2>${l.name}</h2>
  <p>${l.skill} • ${l.location}</p>
  <p>Experience: ${l.experience} yrs</p>
  <p>${l.about}</p>
  <p>Wage: ₹${l.wage}/day</p>
  <p>⭐ ${l.rating.toFixed(1)}</p>

  <button onclick="assignJob(${l.id})">Assign Job</button>
 `;
 profileModal.style.display="block";
}

function assignJob(labourId){
 const openJob=jobs.find(j=>j.status==="Open");
 if(!openJob){alert("No open job");return;}
 openJob.status="In Progress";
 openJob.labourer=labourId;
 renderJobs();
 closeModal();
}

/* COMPLETE & RATE */
function completeJob(id){
 const job=jobs.find(j=>j.id===id);
 job.status="Completed";
 completedJobs++;
 rateLabourer(job.labourer);
 renderJobs();
 updateDashboard();
}

function rateLabourer(labourId){
 const l=labourers.find(x=>x.id===labourId);
 modalData.innerHTML=`
  <h2>Rate ${l.name}</h2>
  <div class="rating">
   ${[1,2,3,4,5].map(i=>`<span onclick="submitRating(${labourId},${i})">★</span>`).join("")}
  </div>`;
 profileModal.style.display="block";
}

function submitRating(id,val){
 const l=labourers.find(x=>x.id===id);
 l.rating=(l.rating*l.ratingsCount+val)/(++l.ratingsCount);
 closeModal();
 renderLabourers(labourers);
}

function closeModal(){profileModal.style.display="none";}

/* SEARCH */
["skillFilter","locationFilter","wageFilter"].forEach(i=>{
 document.getElementById(i).addEventListener("input",()=>{
  renderLabourers(labourers.filter(l=>
   (!skillFilter.value||l.skill.toLowerCase().includes(skillFilter.value.toLowerCase())) &&
   (!locationFilter.value||l.location.toLowerCase().includes(locationFilter.value.toLowerCase())) &&
   (!wageFilter.value||l.wage<=wageFilter.value)
  ));
 });
});

renderLabourers(labourers);
updateDashboard();
