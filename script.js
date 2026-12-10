let tickets = [
  {
    id: "INC-1041",
    title: "Production Ingress Latency Spike on Node-02",
    category: "Network & DNS",
    priority: "Critical",
    status: "Open",
    assignee: "Mridul Sharma",
    description: "HTTP 95th percentile response time crossed 420ms on ap-south gateway."
  },
  {
    id: "INC-1042",
    title: "Trivy CVE-2026 Base Image Patch Required",
    category: "Security & IAM",
    priority: "High",
    status: "In Progress",
    assignee: "Anaya Verma",
    description: "Upgrade Alpine OpenSSL package in frontend container image before rollout."
  },
  {
    id: "INC-1043",
    title: "CoreDNS Intermittent Lookup Timeout",
    category: "Network & DNS",
    priority: "High",
    status: "Open",
    assignee: "Rohit Nair",
    description: "Internal service discovery delaying microservice health checks by 2 seconds."
  },
  {
    id: "INC-1044",
    title: "RHEL 9.7 Worker Node Disk Quota Warning",
    category: "Infrastructure",
    priority: "Medium",
    status: "In Progress",
    assignee: "Mridul Sharma",
    description: "/var/lib/docker overlay2 storage reached 78% capacity on staging VM."
  },
  {
    id: "INC-1045",
    title: "SSL Certificate Auto-Renewal Verification",
    category: "Security & IAM",
    priority: "Low",
    status: "Resolved",
    assignee: "Sneha Gupta",
    description: "Verified TLS 1.3 certificate chain renewal for supportops.local endpoint."
  },
  {
    id: "INC-1046",
    title: "Redis Session Cache Eviction Alert",
    category: "Database",
    priority: "Medium",
    status: "Resolved",
    assignee: "Vikram Rao",
    description: "Tuned maxmemory-policy to allkeys-lru to prevent session drops under peak load."
  }
];

const container = document.getElementById("ticketsContainer");
const searchInput = document.getElementById("searchInput");
const priorityFilter = document.getElementById("priorityFilter");
const statusFilter = document.getElementById("statusFilter");

function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateStatsAndCharts() {
  const total = tickets.length;
  const critical = tickets.filter(t => t.priority === "Critical" && t.status !== "Resolved").length;
  const progress = tickets.filter(t => t.status === "In Progress").length;
  const resolved = tickets.filter(t => t.status === "Resolved").length;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statCritical").textContent = critical;
  document.getElementById("statProgress").textContent = progress;
  document.getElementById("statResolved").textContent = resolved;

  drawPieChart();
  drawBarChart();
}

function renderTickets() {
  const query = searchInput.value.toLowerCase().trim();
  const prio = priorityFilter.value;
  const status = statusFilter.value;

  const filtered = tickets.filter(t => {
    const matchesText =
      t.id.toLowerCase().includes(query) ||
      t.title.toLowerCase().includes(query) ||
      t.category.toLowerCase().includes(query) ||
      t.assignee.toLowerCase().includes(query);
    const matchesPrio = prio === "ALL" || t.priority === prio;
    const matchesStatus = status === "ALL" || t.status === status;
    return matchesText && matchesPrio && matchesStatus;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color:#64748b; padding:12px;">No matching tickets found for current filter criteria.</p>`;
    return;
  }

  container.innerHTML = filtered.map(ticket => {
    const statusClass =
      ticket.status === "Open" ? "open" :
      ticket.status === "In Progress" ? "progress" : "resolved";

    return `
      <article class="ticket-card">
        <div>
          <div class="ticket-meta">
            <span class="ticket-id">${ticket.id}</span>
            <span class="priority-badge prio-${ticket.priority}">${ticket.priority}</span>
          </div>
          <h4 style="margin-top:10px;">${ticket.title}</h4>
          <p style="margin-top:6px;">${ticket.description}</p>
        </div>
        <div>
          <div style="font-size:0.78rem; color:#475569; margin-bottom:8px;">
            <strong>Category:</strong> ${ticket.category} • <strong>Owner:</strong> ${ticket.assignee}
          </div>
          <div class="ticket-footer">
            <span class="status-pill ${statusClass}">${ticket.status}</span>
            ${
              ticket.status !== "Resolved"
                ? `<button class="resolve-btn" onclick="markResolved('${ticket.id}')">Mark Resolved</button>`
                : `<span style="color:#16a34a; font-weight:600;">✓ Closed</span>`
            }
          </div>
        </div>
      </article>
    `;
  }).join("");
}

window.markResolved = function (id) {
  const item = tickets.find(t => t.id === id);
  if (item) {
    item.status = "Resolved";
    updateStatsAndCharts();
    renderTickets();
    showToast(`${id} marked as Resolved!`);
  }
};

// Donut Pie Chart on HTML5 Canvas
function drawPieChart() {
  const canvas = document.getElementById("priorityPieChart");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const counts = {
    Critical: tickets.filter(t => t.priority === "Critical").length,
    High: tickets.filter(t => t.priority === "High").length,
    Medium: tickets.filter(t => t.priority === "Medium").length,
    Low: tickets.filter(t => t.priority === "Low").length
  };

  const colors = {
    Critical: "#ef4444",
    High: "#f97316",
    Medium: "#0f172a",
    Low: "#38bdf8"
  };

  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  let startAngle = -0.5 * Math.PI;
  const cx = 110, cy = 110, radius = 92;

  Object.keys(counts).forEach(key => {
    const slice = (counts[key] / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = colors[key];
    ctx.fill();
    startAngle += slice;
  });

  // Inner White Circle for Donut Effect
  ctx.beginPath();
  ctx.arc(cx, cy, 52, 0, 2 * Math.PI);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.font = "bold 18px Segoe UI";
  ctx.textAlign = "center";
  ctx.fillText(total, cx, cy + 2);
  ctx.font = "11px Segoe UI";
  ctx.fillStyle = "#64748b";
  ctx.fillText("Tickets", cx, cy + 17);

  const legend = document.getElementById("pieLegend");
  legend.innerHTML = Object.keys(counts).map(k => `
    <div class="legend-item">
      <span class="legend-swatch" style="background:${colors[k]}"></span>
      <span>${k}: <strong>${counts[k]}</strong></span>
    </div>
  `).join("");
}

// Weekly Bar Graph on HTML5 Canvas
function drawBarChart() {
  const canvas = document.getElementById("weeklyBarChart");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const incoming = [14, 19, 12, 22, 18, 9, 11];
  const resolved = [13, 17, 12, 20, 17, 9, 10];

  const baseLine = 185;
  const barWidth = 18;
  const gap = 64;

  ctx.strokeStyle = "#fed7aa";
  ctx.beginPath();
  ctx.moveTo(25, baseLine);
  ctx.lineTo(465, baseLine);
  ctx.stroke();

  days.forEach((day, i) => {
    const x = 42 + i * gap;
    const h1 = incoming[i] * 6.5;
    const h2 = resolved[i] * 6.5;

    // Incoming bar (Dark Navy)
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x, baseLine - h1, barWidth, h1);

    // Resolved bar (Peach Orange)
    ctx.fillStyle = "#f97316";
    ctx.fillRect(x + barWidth + 4, baseLine - h2, barWidth, h2);

    ctx.fillStyle = "#475569";
    ctx.font = "12px Segoe UI";
    ctx.textAlign = "center";
    ctx.fillText(day, x + barWidth, baseLine + 18);
  });
}

// Sidebar Navigation Filtering
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;

    const analytics = document.getElementById("analyticsSection");
    const ticketsSec = document.getElementById("ticketsSection");
    const nodesSec = document.getElementById("nodesSection");

    analytics.style.display = (view === "dashboard" || view === "analytics") ? "grid" : "none";
    ticketsSec.style.display = (view === "dashboard" || view === "tickets") ? "block" : "none";
    nodesSec.style.display = (view === "dashboard" || view === "nodes") ? "block" : "none";
  });
});

// Modal & Form Handlers
const modal = document.getElementById("ticketModal");
document.getElementById("openModalBtn").onclick = () => modal.classList.add("show");
document.getElementById("closeModalBtn").onclick = () => modal.classList.remove("show");
document.getElementById("cancelModalBtn").onclick = () => modal.classList.remove("show");

document.getElementById("newTicketForm").addEventListener("submit", e => {
  e.preventDefault();
  const nextNum = 1041 + tickets.length;
  const newTicket = {
    id: `INC-${nextNum}`,
    title: document.getElementById("ticketTitle").value.trim(),
    category: document.getElementById("ticketCategory").value,
    priority: document.getElementById("ticketPriority").value,
    status: "Open",
    assignee: document.getElementById("ticketAssignee").value.trim(),
    description: document.getElementById("ticketDesc").value.trim()
  };

  tickets.unshift(newTicket);
  e.target.reset();
  modal.classList.remove("show");
  updateStatsAndCharts();
  renderTickets();
  showToast(`Ticket ${newTicket.id} created successfully!`);
});

searchInput.addEventListener("input", renderTickets);
priorityFilter.addEventListener("change", renderTickets);
statusFilter.addEventListener("change", renderTickets);
document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  searchInput.value = "";
  priorityFilter.value = "ALL";
  statusFilter.value = "ALL";
  renderTickets();
});

// Initial Render
updateStatsAndCharts();
renderTickets();
