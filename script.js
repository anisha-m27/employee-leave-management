let leaveRequests = JSON.parse(localStorage.getItem("leaveRequests")) || [];
let editIndex = null;

const leaveForm = document.getElementById("leaveForm");
const leaveTableBody = document.getElementById("leaveTableBody");
const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");
const totalDays = document.getElementById("totalDays");
const searchInput = document.getElementById("searchInput");

// Calculate total leave days
function calculateDays() {
  const start = new Date(startDate.value);
  const end = new Date(endDate.value);
  if (start && end && end >= start) {
    const diff = (end - start) / (1000 * 3600 * 24) + 1;
    totalDays.value = diff;
  } else {
    totalDays.value = "";
  }
}

startDate.addEventListener("change", calculateDays);
endDate.addEventListener("change", calculateDays);

// Render table
function renderTable() {
  leaveTableBody.innerHTML = "";
  leaveRequests.forEach((req, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${req.name}</td>
      <td>${req.type}</td>
      <td>${req.start}</td>
      <td>${req.end}</td>
      <td>${req.days}</td>
      <td class="status-${req.status.toLowerCase()}">${req.status}</td>
      <td>
        <select onchange="updateStatus(${index}, this.value)" class="form-select mb-1">
          <option value="">Change</option>
          <option value="Approved">Approve</option>
          <option value="Rejected">Reject</option>
        </select>
        <button class="btn btn-sm btn-warning" onclick="editLeave(${index})">Edit</button>
      </td>
    `;

    leaveTableBody.appendChild(row);
  });
}

// Add or Update leave request
leaveForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("employeeName").value;
  const type = document.getElementById("leaveType").value;
  const start = startDate.value;
  const end = endDate.value;
  const days = totalDays.value;

  if (!name || !type || !start || !end || !days) return;

  const leaveData = { name, type, start, end, days, status: "Pending" };

  if (editIndex !== null) {
    // Update existing record
    leaveRequests[editIndex] = leaveData;
    editIndex = null;
  } else {
    // Add new record
    leaveRequests.push(leaveData);
  }

  localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));
  leaveForm.reset();
  totalDays.value = "";
  renderTable();
});

// Update status
function updateStatus(index, newStatus) {
  if (!newStatus) return;
  leaveRequests[index].status = newStatus;
  localStorage.setItem("leaveRequests", JSON.stringify(leaveRequests));
  renderTable();
}

// Edit leave
function editLeave(index) {
  const req = leaveRequests[index];
  
  document.getElementById("employeeName").value = req.name;
  document.getElementById("leaveType").value = req.type;
  document.getElementById("startDate").value = req.start;
  document.getElementById("endDate").value = req.end;
  document.getElementById("totalDays").value = req.days;

  editIndex = index; // Store index to update later
}

// Search filter
searchInput.addEventListener("input", () => {
  const term = searchInput.value.toLowerCase();
  leaveTableBody.innerHTML = "";
  leaveRequests
    .filter(req => req.name.toLowerCase().includes(term))
    .forEach((req, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${req.name}</td>
        <td>${req.type}</td>
        <td>${req.start}</td>
        <td>${req.end}</td>
        <td>${req.days}</td>
        <td class="status-${req.status.toLowerCase()}">${req.status}</td>
        <td>
          <select onchange="updateStatus(${index}, this.value)" class="form-select mb-1">
            <option value="">Change</option>
            <option value="Approved">Approve</option>
            <option value="Rejected">Reject</option>
          </select>
          <button class="btn btn-sm btn-warning" onclick="editLeave(${index})">Edit</button>
        </td>
      `;
      leaveTableBody.appendChild(row);
    });
});

// Initial render
renderTable();
