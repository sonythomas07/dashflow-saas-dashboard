const pageContent = document.getElementById("pageContent");

const dashboardTemplate = pageContent ? pageContent.innerHTML : "";

let revenueChart = null;
let salesChart = null;

function destroyCharts() {
    if (revenueChart) {
        revenueChart.destroy();
        revenueChart = null;
    }

    if (salesChart) {
        salesChart.destroy();
        salesChart = null;
    }
}

function initCharts() {
    const revenueCtx = document.getElementById("revenueChart");
    const salesCtx = document.getElementById("salesChart");

    if (typeof Chart === "undefined" || !revenueCtx || !salesCtx) {
        return;
    }

    const existingRevenueChart = Chart.getChart(revenueCtx);
    const existingSalesChart = Chart.getChart(salesCtx);

    if (existingRevenueChart) {
        existingRevenueChart.destroy();
    }

    if (existingSalesChart) {
        existingSalesChart.destroy();
    }

    revenueChart = new Chart(revenueCtx, {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
                label: "Revenue",
                data: [12000, 18000, 15000, 22000, 19000, 24780],
                borderColor: "#4F46E5",
                backgroundColor: "rgba(79,70,229,0.15)",
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    salesChart = new Chart(salesCtx, {
        type: "bar",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{
                label: "Sales",
                data: [320, 420, 510, 430, 600, 550, 680],
                backgroundColor: "#4F46E5",
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

const pages = {
    Dashboard: dashboardTemplate,

  Analytics: `
    <div class="page-header">
        <div>
            <h1>Analytics</h1>
            <p>Website analytics overview.</p>
        </div>
    </div>

    <div class="stats-grid">

    <div class="stat-card">
    <div class="stat-info">
    <h3>Visitors</h3>
    <h2>84,219</h2>
    <span>+18%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Page Views</h3>
    <h2>245K</h2>
    <span>+12%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Bounce Rate</h3>
    <h2>32%</h2>
    <span>-6%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Avg Session</h3>
    <h2>4m 21s</h2>
    <span>+9%</span>
    </div>
    </div>

    </div>
  `,

  Sales: `
    <div class="page-header">
        <div>
            <h1>Sales</h1>
            <p>Manage your sales performance.</p>
        </div>
    </div>

    <div class="stats-grid">

    <div class="stat-card">
    <div class="stat-info">
    <h3>Total Sales</h3>
    <h2>$182,450</h2>
    <span>+16%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Orders</h3>
    <h2>1,854</h2>
    <span>+9%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Refunds</h3>
    <h2>24</h2>
    <span>-3%</span>
    </div>
    </div>

    <div class="stat-card">
    <div class="stat-info">
    <h3>Avg Order</h3>
    <h2>$98</h2>
    <span>+4%</span>
    </div>
    </div>

    </div>
  `,

  Products: `
    <div class="page-header">
        <div>
            <h1>Products</h1>
            <p>Manage your product inventory.</p>
        </div>
    </div>

    <div class="table-card">

    <div class="card-header">
    <h3>Products</h3>
    <button>Add Product</button>
    </div>

    <table>

    <thead>
    <tr>
    <th>Product</th>
    <th>Category</th>
    <th>Stock</th>
    <th>Price</th>
    </tr>
    </thead>

    <tbody>

    <tr>
    <td>MacBook Pro</td>
    <td>Laptop</td>
    <td>42</td>
    <td>$2499</td>
    </tr>

    <tr>
    <td>iPhone 16</td>
    <td>Mobile</td>
    <td>65</td>
    <td>$999</td>
    </tr>

    <tr>
    <td>Apple Watch</td>
    <td>Wearable</td>
    <td>38</td>
    <td>$499</td>
    </tr>

    <tr>
    <td>AirPods Pro</td>
    <td>Audio</td>
    <td>71</td>
    <td>$249</td>
    </tr>

    </tbody>

    </table>

    </div>
  `,

  Customers: `
    <div class="page-header">
        <div>
            <h1>Customers</h1>
            <p>Manage your customers.</p>
        </div>
    </div>

    <div class="table-card">

    <div class="card-header">
    <h3>Customer List</h3>
    <button>Add Customer</button>
    </div>

    <table>

    <thead>
    <tr>
    <th>Name</th>
    <th>Email</th>
    <th>Orders</th>
    <th>Status</th>
    </tr>
    </thead>

    <tbody>

    <tr>
    <td>John Smith</td>
    <td>john@email.com</td>
    <td>24</td>
    <td><span class="status completed">Active</span></td>
    </tr>

    <tr>
    <td>Sarah Lee</td>
    <td>sarah@email.com</td>
    <td>18</td>
    <td><span class="status pending">Pending</span></td>
    </tr>

    <tr>
    <td>David Kim</td>
    <td>david@email.com</td>
    <td>31</td>
    <td><span class="status completed">Active</span></td>
    </tr>

    <tr>
    <td>Emma Wilson</td>
    <td>emma@email.com</td>
    <td>7</td>
    <td><span class="status cancelled">Inactive</span></td>
    </tr>

    </tbody>

    </table>

    </div>
  `,

  Settings: `
    <div class="page-header">
        <div>
            <h1>Settings</h1>
            <p>Manage your account settings.</p>
        </div>
    </div>

    <div class="table-card">

    <div class="card-header">
    <h3>Profile Settings</h3>
    </div>

    <div style="display:flex; flex-direction:column; gap:20px; margin-top:20px;">

    <div>
    <label>Name</label>
    <input
    type="text"
    value="John Doe"
    >
    </div>

    <div>
    <label>Email</label>
    <input
    type="email"
    value="john@email.com"
    >
    </div>

    <div>
    <label>Password</label>
    <input
    type="password"
    value="12345678"
    >
    </div>

    <button style="width:180px;">
    Save Changes
    </button>

    </div>

    </div>
  `,
};

function renderPage(page) {
    if (!pageContent || !pages[page]) {
        return;
    }

    localStorage.setItem("activePage", page);

    if (page !== "Dashboard") {
        destroyCharts();
    }

    pageContent.style.opacity = "0";

    setTimeout(() => {
        pageContent.innerHTML = pages[page];
        pageContent.classList.remove("page-transition");
        void pageContent.offsetWidth;
        pageContent.classList.add("page-transition");
        pageContent.style.opacity = "1";

        if (page === "Dashboard") {
            initCharts();
        }
    }, 150);
}

document.querySelectorAll(".nav-item").forEach((item) => {
    item.addEventListener("click", (e) => {
        e.preventDefault();

        const pageLabel = item.querySelector("span");

        if (!pageLabel) {
            return;
        }

        renderPage(pageLabel.textContent.trim());
    });
});

const sidebarToggle = document.getElementById("sidebarToggle");
const dashboard = document.querySelector(".dashboard");

if (sidebarToggle && dashboard) {
    sidebarToggle.addEventListener("click", () => {
        dashboard.classList.toggle("sidebar-collapsed");
    });
}

const savedPage = localStorage.getItem("activePage") || localStorage.getItem("activeMenu");

if (savedPage && savedPage !== "Dashboard") {
    renderPage(savedPage);
} else {
    initCharts();
}