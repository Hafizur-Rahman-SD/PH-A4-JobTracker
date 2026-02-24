

//  Seed Data (8 jobs fixed)
// NOTE: We will NOT save jobs list in localStorage.
const seedJobs = [
  {
    id: "j1",
    companyName: "Mobile First Corp",
    position: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description:
      "Build cross-platform mobile apps in React Native. Work with product + QA to ship features weekly and improve performance.",
    status: "none",
  },
  {
    id: "j2",
    companyName: "WebFlow Agency",
    position: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    description:
      "Create marketing websites for small businesses. Strong layout sense, clean HTML/CSS, and client communication matters.",
    status: "none",
  },
  {
    id: "j3",
    companyName: "FinSight Analytics",
    position: "Junior Frontend Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$70,000 - $92,000",
    description:
      "Work on dashboards (charts, tables, filters). Fix UI bugs, improve accessibility, and write maintainable JavaScript.",
    status: "none",
  },
  {
    id: "j4",
    companyName: "CloudCart",
    position: "JavaScript Developer",
    location: "New York, NY",
    type: "Hybrid",
    salary: "$75,000 - $105,000",
    description:
      "Help build e-commerce features like product search, cart logic and checkout UI. Focus on clean code and good UX.",
    status: "none",
  },
  {
    id: "j5",
    companyName: "HealthBridge",
    position: "UI Developer",
    location: "Chicago, IL",
    type: "On-site",
    salary: "$68,000 - $90,000",
    description:
      "Create reusable UI components, improve loading speed, and keep designs consistent across a healthcare portal.",
    status: "none",
  },
  {
    id: "j6",
    companyName: "EduSpark",
    position: "Frontend Intern (Paid)",
    location: "Remote (US time)",
    type: "Internship",
    salary: "$18 - $28 / hour",
    description:
      "Assist in building learning pages, fix small bugs, and practice basic testing. Great for beginner-to-junior growth.",
    status: "none",
  },
  {
    id: "j7",
    companyName: "GreenByte Solutions",
    position: "Junior Web Developer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$72,000 - $95,000",
    description:
      "Maintain a web app that tracks energy usage. Implement features, connect APIs, and polish responsive layouts.",
    status: "none",
  },
  {
    id: "j8",
    companyName: "Nova Studio",
    position: "Frontend Engineer (Entry)",
    location: "Toronto, Canada",
    type: "Full-time",
    salary: "CA$65,000 - CA$88,000",
    description:
      "Ship UI for client projects. Expect HTML/CSS, JavaScript, Git, and teamwork. Bonus: debug tricky UI states.",
    status: "none",
  },
];

//  DOM references HTML elemnent Dhore 


var totalCountEl = document.getElementById("totalCount");
var interviewCountEl = document.getElementById("interviewCount");
var rejectedCountEl = document.getElementById("rejectedCount");

var jobsArea = document.getElementById("jobsArea");
var emptyState = document.getElementById("emptyState");
var emptyTitle = document.getElementById("emptyTitle");
var emptyText = document.getElementById("emptyText");

var tabCountEl = document.getElementById("tabCount");
var activeTabLabelEl = document.getElementById("activeTabLabel");

var tabs = document.querySelectorAll(".tab");

// App state (memory only)
//  jobs array memory te thakbe
// Reload Dile seedJobs copy Theke abar  initial data asbe

var jobs = copyJobs(seedJobs);
var activeTab = "all";

// page load hole first render

renderAll();


//  Tabs click events

for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    var tabName = this.dataset.tab; // all / interview / rejected
    setActiveTab(tabName);
  });
}

//  Event Delegation 
// One listener -> cleaner + beginner friendly.

jobsArea.addEventListener("click", function (e) {
  var actionBtn = e.target.closest("[data-action]");
  if (!actionBtn) return;

  var action = actionBtn.dataset.action;
  var jobId = actionBtn.dataset.id;

  if (action === "set-interview") {
    updateStatus(jobId, "interview");
  } else if (action === "set-rejected") {
    updateStatus(jobId, "rejected");
  } else if (action === "delete") {
    deleteJob(jobId);
  }
});

// Functions 

// Copy function seedJobs theke fresh copy make kore 

function copyJobs(list) {
  var newList = [];
  for (var i = 0; i < list.length; i++) {
    // shallow copy each job object
    newList.push({
      id: list[i].id,
      companyName: list[i].companyName,
      position: list[i].position,
      location: list[i].location,
      type: list[i].type,
      salary: list[i].salary,
      description: list[i].description,
      status: list[i].status,
    });
  }
  return newList;
}

// Active tab set + UI update
function setActiveTab(tabName) {
  activeTab = tabName;

  // tabs UI update
  for (var i = 0; i < tabs.length; i++) {
    var isActive = tabs[i].dataset.tab === tabName;
    tabs[i].classList.toggle("tab--active", isActive);
    tabs[i].setAttribute("aria-selected", isActive ? "true" : "false");
  }

  // re-render everything
  renderAll();
}

// Status update Interview <-> Rejected toggle support
function updateStatus(jobId, nextStatus) {
  // job finding 

  var job = findJobById(jobId);
  if (!job) return;

  // status set  (toggle works naturally: interview -> rejected, rejected -> interview)
  job.status = nextStatus;

  //  click  tab changed 
  setActiveTab(nextStatus);
}

// Delete job From current UI remove

function deleteJob(jobId) {
  var newJobs = [];
  for (var i = 0; i < jobs.length; i++) {
    if (jobs[i].id !== jobId) {
      newJobs.push(jobs[i]);
    }
  }
  jobs = newJobs;

  // delete korle active tab same thake 
  renderAll();
}

// Helper id diye job খুঁজে পাই
function findJobById(jobId) {
  for (var i = 0; i < jobs.length; i++) {
    if (jobs[i].id === jobId) return jobs[i];
  }
  return null;
}

// Filtered list returns 
function getFilteredJobs() {
  if (activeTab === "all") return jobs;

  var filtered = [];
  for (var i = 0; i < jobs.length; i++) {
    if (jobs[i].status === activeTab) filtered.push(jobs[i]);
  }
  return filtered;
}

// One function to render everything
function renderAll() {
  renderDashboard();
  renderTabCount();
  renderJobs();
}

// Dashboard counts update
function renderDashboard() {
  var total = jobs.length;

  var interview = 0;
  var rejected = 0;

  for (var i = 0; i < jobs.length; i++) {
    if (jobs[i].status === "interview") interview++;
    if (jobs[i].status === "rejected") rejected++;
  }

  totalCountEl.textContent = total;
  interviewCountEl.textContent = interview;
  rejectedCountEl.textContent = rejected;
}

// Right side tab label + count
function renderTabCount() {
  var list = getFilteredJobs();

  activeTabLabelEl.textContent = titleCase(activeTab);
  tabCountEl.textContent = list.length + (list.length === 1 ? " job" : " jobs");
}

// Jobs render + empty state handle
function renderJobs() {
  var list = getFilteredJobs();

  // If empty, show emptyState
  if (list.length === 0) {
    jobsArea.innerHTML = "";
    emptyState.classList.remove("hidden");

    if (activeTab === "interview") {
      emptyTitle.textContent = "No interview jobs available";
      emptyText.innerHTML =
        'Click <b>Interview</b> button from a card in <b>All</b> tab to move it here.';
    } else if (activeTab === "rejected") {
      emptyTitle.textContent = "No rejected jobs available";
      emptyText.innerHTML =
        'Click <b>Rejected</b> button from a card in <b>All</b> tab to move it here.';
    } else {
      emptyTitle.textContent = "No jobs available";
      emptyText.innerHTML =
        "You deleted all jobs in this session. Reload the page to get the default 8 jobs again.";
    }
    return;
  }

  // otherwise show jobs list
  emptyState.classList.add("hidden");

  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += jobCardHTML(list[i]);
  }
  jobsArea.innerHTML = html;
}

// Generate one job card HTML
function jobCardHTML(job) {
  // status badge
  var statusBadge = "";
  if (job.status !== "none") {
    statusBadge =
      '<span class="badge badge--status ' +
      job.status +
      '">' +
      titleCase(job.status) +
      "</span>";
  } else {
    statusBadge = '<span class="badge">Status: Not set</span>';
  }

  // button selected states
  var interviewSelected = job.status === "interview" ? "btn--selected" : "";
  var rejectedSelected = job.status === "rejected" ? "btn--selected" : "";

  return (
    '<article class="card" data-id="' + job.id + '">' +
      '<div class="card__top">' +
        "<div>" +
          '<h3 class="card__title">' + escapeHTML(job.companyName) + "</h3>" +
          '<p class="card__role">' + escapeHTML(job.position) + "</p>" +
        "</div>" +

        '<button class="iconBtn" title="Delete job" aria-label="Delete job" data-action="delete" data-id="' + job.id + '">' +
          // trash icon
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M3 6h18" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
            '<path d="M8 6V4h8v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
            '<path d="M6 6l1 16h10l1-16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
            '<path d="M10 11v7M14 11v7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
          "</svg>" +
        "</button>" +
      "</div>" +

      '<div class="meta">' +
        '<span class="badge">' + escapeHTML(job.location) + "</span>" +
        '<span class="badge">' + escapeHTML(job.type) + "</span>" +
        '<span class="badge">' + escapeHTML(job.salary) + "</span>" +
        statusBadge +
      "</div>" +

      '<p class="card__desc">' + escapeHTML(job.description) + "</p>" +

      '<div class="card__actions">' +
        '<button class="btn btn--green ' + interviewSelected + '" data-action="set-interview" data-id="' + job.id + '">Interview</button>' +
        '<button class="btn btn--red ' + rejectedSelected + '" data-action="set-rejected" data-id="' + job.id + '">Rejected</button>' +
      "</div>" +
    "</article>"
  );
}

// Make "interview" => "Interview"
function titleCase(str) {
  if (str === "all") return "All";
  if (str === "interview") return "Interview";
  if (str === "rejected") return "Rejected";
  return str;
}

// Security: user text safe (avoid breaking HTML)
function escapeHTML(input) {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}