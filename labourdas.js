/* ======================================================
   GLOBAL HELPERS
====================================================== */



const $ = id => document.getElementById(id);

/* API PATHS */
const API = {
    saveProfile : "save_profile.php",
    getProfile : "get_profile.php",
    getJobs : "get_jobs.php",
    getRequests : "get_requests.php",
    getEarnings : "get_earnings.php"
};

/* ======================================================
   DOM ELEMENTS
====================================================== */

const nameInput = $("nameInput");
const phoneInput = $("phoneInput");
const locationInput = $("locationInput");
const skillInput = $("skillInput");
const wageInput = $("wageInput");

const profileName = $("profileName");
const profileSkill = $("profileSkill");
const profileLocation = $("profileLocation");

const profilePic = $("profilePic");
const picUpload = $("picUpload");

/* Earnings Elements */
const earningsList = $("earningsList");
const totalEarnings = $("totalEarnings");
const totalJobs = $("totalJobs");
const averageWage = $("averageWage");

/* ======================================================
   PAGE SWITCH
====================================================== */

function showPage(id){
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    $(id).classList.add("active");

    if(id==="jobs") loadJobs();
    if(id==="workRequests") loadWorkRequests();
    if(id==="earnings") loadEarnings();
}

/* ======================================================
   PROFILE SAVE
====================================================== */

async function saveProfile(){

    const profile = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        location: locationInput.value.trim(),
        skill: skillInput.value,
        wage: wageInput.value,
        image: localStorage.getItem("profileImage") || ""
    };

    await fetch(API.saveProfile,{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify(profile)
    });

    updateProfileUI(profile);
    showToast("Profile Saved Successfully");
}

/* ======================================================
   LOAD PROFILE
====================================================== */

async function loadProfile(){

    const phone = phoneInput.value;
    if(!phone) return;

    const res = await fetch(API.getProfile+"?phone="+phone);
    const p = await res.json();

    if(!p) return;

    nameInput.value = p.name || "";
    locationInput.value = p.location || "";
    skillInput.value = p.skill || "";
    wageInput.value = p.wage || "";

    updateProfileUI(p);

    if(p.profile_image){
        profilePic.src = p.profile_image;
    }
}

/* ======================================================
   UPDATE PROFILE UI
====================================================== */

function updateProfileUI(p){
    profileName.textContent = p.name || "Worker Name";
    profileSkill.textContent = p.skill || "Skill";
    profileLocation.textContent = p.location || "Location";
}

/* ======================================================
   PROFILE IMAGE UPLOAD
====================================================== */

picUpload.addEventListener("change",()=>{
    const file = picUpload.files[0];
    if(!file) return;

    const reader = new FileReader();
    reader.onload = ()=>{
        profilePic.src = reader.result;
        localStorage.setItem("profileImage", reader.result);
    };
    reader.readAsDataURL(file);
});

/* ======================================================
   TAB SWITCH
====================================================== */

function openTab(tabId){

    document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c=>c.classList.remove("active"));

    document.querySelector(`[onclick="openTab('${tabId}')"]`).classList.add("active");
    $(tabId).classList.add("active");
}

/* ======================================================
   TOAST
====================================================== */

function showToast(msg){
    const t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = `
    position:fixed;
    bottom:20px;
    right:20px;
    background:#2563eb;
    color:white;
    padding:14px 20px;
    border-radius:12px;
    z-index:9999;
    `;
    document.body.appendChild(t);
    setTimeout(()=>t.remove(),2500);
}

/* ======================================================
   JOB SYSTEM
====================================================== */

let jobs = [];

async function loadJobs(){

    const res = await fetch(API.getJobs);
    jobs = await res.json();

    filterJobs();
}

function filterJobs(){

    const location = $("filterLocation").value.toLowerCase();
    const jobType = $("filterJob").value;
    const minWage = Number($("filterWage").value) || 0;
    const selectedDate = $("filterDate").value;

    const jobList = $("jobList");
    jobList.innerHTML="";

    const filtered = jobs.filter(job=>
        (!location || job.location.toLowerCase().includes(location)) &&
        (!jobType || job.job_type===jobType) &&
        job.wage >= minWage &&
        (!selectedDate || job.posted===selectedDate)
    );

    if(!filtered.length){
        jobList.innerHTML=`<div>No Jobs Found</div>`;
        return;
    }

    filtered.forEach(renderJob);
}

function renderJob(job){

    const jobList = $("jobList");

    const card = document.createElement("div");
    card.className="job-card";

    card.innerHTML=`
        <h3>${job.title}</h3>
        <p>Job: ${capitalize(job.job_type)}</p>
        <p>Location: ${capitalize(job.location)}</p>
        <p>Wage: ₹${job.wage}</p>
        <p>Posted: ${formatDate(job.posted)}</p>
    `;

    jobList.appendChild(card);
}

/* ======================================================
   WORK REQUESTS
====================================================== */

let workRequests = [];

async function loadWorkRequests(){

    const phone = phoneInput.value;
    if(!phone) return;

    const res = await fetch(API.getRequests+"?phone="+phone);
    workRequests = await res.json();

    renderRequests();
}

function renderRequests(){

    const container = $("workRequestList");
    container.innerHTML="";

    if(!workRequests.length){
        container.innerHTML="<div>No Requests</div>";
        return;
    }

    workRequests.forEach(r=>{

        const card = document.createElement("div");
        card.className="work-card";

        card.innerHTML=`
            <h3>${r.job_id}</h3>
            <p>Employer: ${r.employer}</p>
            <p>Date: ${formatDate(r.work_date)}</p>
            <p>Status: ${r.status}</p>
        `;

        container.appendChild(card);
    });
}

/* ======================================================
   EARNINGS
====================================================== */

async function loadEarnings(){

    const phone = phoneInput.value;
    if(!phone) return;

    const res = await fetch(API.getEarnings+"?phone="+phone);
    const data = await res.json();

    earningsList.innerHTML="";

    let total=0;

    data.forEach(e=>{

        total += Number(e.amount);

        earningsList.innerHTML+=`
        <div class="earning-row">
            <h4>${e.job_title}</h4>
            <p>₹${e.amount}</p>
            <p>${formatDate(e.payment_date)}</p>
        </div>`;
    });

    totalEarnings.textContent="₹"+total;
    totalJobs.textContent=data.length;
    averageWage.textContent="₹"+Math.round(total/(data.length||1));
}

/* ======================================================
   CALENDAR AVAILABILITY (LOCAL)
====================================================== */

let currentDate = new Date();
let availability = JSON.parse(localStorage.getItem("availability")) || {};

const days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function renderCalendar(){

    const calendar = $("calendar");
    const monthYear = $("monthYear");

    calendar.innerHTML="";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent=currentDate.toLocaleDateString("en-IN",{month:"long",year:"numeric"});

    days.forEach(d=>{
        const div=document.createElement("div");
        div.textContent=d;
        div.className="day-label";
        calendar.appendChild(div);
    });

    const firstDay = new Date(year,month,1).getDay();
    const totalDays = new Date(year,month+1,0).getDate();

    for(let i=0;i<firstDay;i++){
        calendar.appendChild(document.createElement("div"));
    }

    for(let day=1;day<=totalDays;day++){

        const dateKey=`${year}-${month+1}-${day}`;

        const cell=document.createElement("div");
        cell.textContent=day;
        cell.className="calendar-date";

        if(availability[dateKey]) cell.classList.add(availability[dateKey]);

        cell.onclick=()=>toggleAvailability(dateKey,cell);

        calendar.appendChild(cell);
    }
}

function toggleAvailability(dateKey,cell){

    if(!availability[dateKey]){
        availability[dateKey]="available";
        cell.classList.add("available");
    }
    else if(availability[dateKey]==="available"){
        availability[dateKey]="unavailable";
        cell.classList.remove("available");
        cell.classList.add("unavailable");
    }
    else{
        delete availability[dateKey];
        cell.className="calendar-date";
    }

    localStorage.setItem("availability",JSON.stringify(availability));
}

function changeMonth(dir){
    currentDate.setMonth(currentDate.getMonth()+dir);
    renderCalendar();
}

/* ======================================================
   HELPERS
====================================================== */

function capitalize(t){
    if(!t) return "";
    return t.charAt(0).toUpperCase()+t.slice(1);
}

function formatDate(d){
    return new Date(d).toLocaleDateString("en-IN",{
        day:"2-digit",
        month:"short",
        year:"numeric"
    });
}

/* ======================================================
   INIT
====================================================== */

document.addEventListener("DOMContentLoaded",()=>{
    renderCalendar();
});
