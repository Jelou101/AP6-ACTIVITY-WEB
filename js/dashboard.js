// ============================================
// DASHBOARD
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ dashboard.js loaded successfully!');
    
    // ===== AUTH CHECK =====
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // ===== USER INFO =====
    const userInfoElement = document.getElementById('userInfo');
    const profileNameElement = document.getElementById('profileName');
    
    if (userInfoElement) {
        userInfoElement.textContent = `👋 Welcome, ${currentUser.name}!`;
    }
    if (profileNameElement) {
        profileNameElement.textContent = currentUser.name;
    }
    
    // ===== LOGOUT =====
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logoutUser();
        });
    }
    
    // ===== SIDEBAR NAVIGATION =====
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.classList.contains('disabled')) {
                e.preventDefault();
                return;
            }
            
            const tabId = this.getAttribute('data-tab');
            
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
            
            tabContents.forEach(content => content.classList.remove('active'));
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
    
    // ===== RENDER ALL PAGES =====
    renderOverview();
    renderActivityChecklist();
    // ===== LESSON FUNCTIONS (from basics.js) =====
    renderVariablesLesson();
    renderObjectsLesson();
    renderArraysLesson();
    renderFunctionsLesson();
    // ===== ACTIVITY 2: DESIGN PATTERNS =====
    renderFactoryLesson();
    renderSingletonLesson();
    console.log('📚 Dashboard ready!');
});


// ============================================
// OVERVIEW PAGE
// ============================================

function renderOverview() {
    const container = document.getElementById('overviewContent');
    if (!container) return;
    
    const user = getCurrentUser();
    const userName = user ? user.name : 'Student';
    
    container.innerHTML = `
        <div class="overview-header">
            <h1>👋 Welcome, ${userName}!</h1>
            <p>AP6 - Cross-Platform Script Development Technology • 1st Semester, A.Y. 2026-2027</p>
        </div>
        
        <!-- Course Info -->
        <div style="background: #e8f0fe; padding: 15px 20px; border-radius: 12px; margin-bottom: 25px; border-left: 4px solid #0f3460;">
            <h4 style="color: #0f3460; margin: 0 0 5px;">Course Information</h4>
            <p style="color: #555; font-size: 14px; margin: 0;">
                <strong>Course:</strong> AP6 - Cross-Platform Script Development | 
                <strong>Credit:</strong> 3 Units | 
                <strong>Year:</strong> 4th Year BSIT
            </p>
            <p style="color: #555; font-size: 13px; margin: 5px 0 0;">
                <strong>Prerequisites:</strong> CC316, PC4112, PC4112L
            </p>
        </div>
        
        <!-- All Topics from Syllabus -->
        <div class="semester-section">
            <h2>Course Topics</h2>
            
            <!-- I. JavaScript Basics -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 20px 0 10px;">I. JavaScript Basics <span style="font-size:12px; color:#28a745; font-weight:400;">✅ Completed</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item">
                    <span class="topic-icon">🔤</span>
                    <h4>Variables</h4>
                    <p>Store and manage data</p>
                    <span class="status-complete">✅ Completed</span>
                </div>
                <div class="topic-grid-item">
                    <span class="topic-icon">📦</span>
                    <h4>Objects</h4>
                    <p>Structure real-world data</p>
                    <span class="status-complete">✅ Completed</span>
                </div>
                <div class="topic-grid-item">
                    <span class="topic-icon">🗂️</span>
                    <h4>Arrays</h4>
                    <p>Handle collections of data</p>
                    <span class="status-complete">✅ Completed</span>
                </div>
                <div class="topic-grid-item">
                    <span class="topic-icon">⚡</span>
                    <h4>Functions</h4>
                    <p>Reusable code blocks</p>
                    <span class="status-complete">✅ Completed</span>
                </div>
            </div>
            
            <!-- II. JavaScript Design Patterns and jQuery Fundamentals -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 25px 0 10px;">II. JavaScript Design Patterns &amp; jQuery Fundamentals <span style="font-size:12px; color:#ffc107; font-weight:400;">⏳ Weeks 3-4</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item">
                    <span class="topic-icon">🏭</span>
                    <h4>Factory Pattern</h4>
                    <p>Creational design pattern</p>
                    <span class="status-pending">✅ Completed</span>
                </div>
                <div class="topic-grid-item">
                    <span class="topic-icon">🔒</span>
                    <h4>Singleton Pattern</h4>
                    <p>Restrict class instances</p>
                    <span class="status-pending">✅ Completed</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🎯</span>
                    <h4>Strategy Pattern</h4>
                    <p>Behavioral design pattern</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📦</span>
                    <h4>Module Pattern</h4>
                    <p>Encapsulation pattern</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🔍</span>
                    <h4>jQuery Fundamentals</h4>
                    <p>Introduction to jQuery</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🎯</span>
                    <h4>jQuery Selectors</h4>
                    <p>DOM selection with jQuery</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🖱️</span>
                    <h4>DOM Manipulation</h4>
                    <p>Modify DOM with jQuery</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
            </div>
            
            <!-- III. Script Modularization, jQuery, and JavaScript Frontend Design -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 25px 0 10px;">III. Script Modularization, jQuery &amp; Frontend Design <span style="font-size:12px; color:#ffc107; font-weight:400;">⏳ Weeks 6-8</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📋</span>
                    <h4>Benefits of Modularization</h4>
                    <p>Advantages of modular code</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📦</span>
                    <h4>CommonJS Module System</h4>
                    <p>require() and module.exports</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🔄</span>
                    <h4>AMD Module System</h4>
                    <p>Asynchronous Module Definition</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🎯</span>
                    <h4>jQuery Event Handling</h4>
                    <p>Bind and trigger events</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🌐</span>
                    <h4>jQuery AJAX</h4>
                    <p>Asynchronous HTTP requests</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🎨</span>
                    <h4>Frontend Design</h4>
                    <p>jQuery Plugins &amp; Extensions</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🚀</span>
                    <h4>Enhancing Web Pages</h4>
                    <p>Dynamic web pages with jQuery</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
            </div>
            
            <!-- IV. Backbone.js -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 25px 0 10px;">IV. Backbone.js <span style="font-size:12px; color:#ffc107; font-weight:400;">⏳ Weeks 10-12</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📖</span>
                    <h4>Overview</h4>
                    <p>Introduction to Backbone.js</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">⚙️</span>
                    <h4>Environment Setup</h4>
                    <p>Configure Backbone.js</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">👁️</span>
                    <h4>Views</h4>
                    <p>UI representation</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">⚡</span>
                    <h4>Events</h4>
                    <p>Event-driven architecture</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📊</span>
                    <h4>Models</h4>
                    <p>Data and business logic</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📚</span>
                    <h4>Collections</h4>
                    <p>Group multiple models</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🚦</span>
                    <h4>Routers</h4>
                    <p>URL routing</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
            </div>
            
            <!-- V. Node.js -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 25px 0 10px;">V. Node.js <span style="font-size:12px; color:#ffc107; font-weight:400;">⏳ Weeks 14-17</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📖</span>
                    <h4>Overview</h4>
                    <p>Introduction to Node.js</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">⚙️</span>
                    <h4>Environment Setup</h4>
                    <p>Configure Node.js</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🌐</span>
                    <h4>HTTP Module</h4>
                    <p>HTTP servers and requests</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📁</span>
                    <h4>File System</h4>
                    <p>Read and write files</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📦</span>
                    <h4>NPM</h4>
                    <p>Package management</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">⚡</span>
                    <h4>Events</h4>
                    <p>Event-driven programming</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📤</span>
                    <h4>Upload Files</h4>
                    <p>File upload handling</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
            </div>
            
            <!-- VI. Script Deployment and Packaging -->
            <h3 style="color: #0f3460; font-size: 16px; margin: 25px 0 10px;">VI. Script Deployment &amp; Packaging <span style="font-size:12px; color:#ffc107; font-weight:400;">⏳ Weeks 14-17</span></h3>
            <div class="topic-grid">
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">🖥️</span>
                    <h4>Client-Server Architecture</h4>
                    <p>Web application architecture</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">☁️</span>
                    <h4>Cloud Server</h4>
                    <p>Cloud deployment basics</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📱</span>
                    <h4>Application to Deploy</h4>
                    <p>Prepare for deployment</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
                <div class="topic-grid-item" style="opacity:0.6;">
                    <span class="topic-icon">📦</span>
                    <h4>Deploy NPM Packages</h4>
                    <p>Publish NPM packages</p>
                    <span class="status-pending">⏳ Upcoming</span>
                </div>
            </div>
        </div>
        
        <!-- Progress -->
        <div style="background: #f8f9fa; padding: 20px; border-radius: 12px; margin-top: 10px;">
            <h4 style="color: #0f3460; margin-bottom: 10px;">📊 Course Progress</h4>
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="flex:1;">
                    <div style="height: 12px; background: #e0e0e0; border-radius: 10px; overflow: hidden;">
                        <div style="height: 100%; width: 12.5%; background: linear-gradient(135deg, #0f3460, #1a1a2e); border-radius: 10px;"></div>
                    </div>
                </div>
                <span style="font-weight: 700; color: #0f3460;">12.5%</span>
            </div>
            <p style="font-size: 13px; color: #888; margin-top: 8px;">
                6 of 32 topics completed
            </p>
            <div style="display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap;">
                <span style="font-size: 12px; background: #28a745; color: white; padding: 2px 12px; border-radius: 12px;">✅ 6 Completed</span>
                <span style="font-size: 12px; background: #ffc107; color: #333; padding: 2px 12px; border-radius: 12px;">⏳ 26 Upcoming</span>
            </div>
        </div>
    `;
}


// ============================================
// ACTIVITY 1 AND 2 CHECKLIST
// ============================================

function renderActivityChecklist() {
    const container = document.getElementById('overviewContent');
    if (!container) return;

    const topics = [
        { id: "variables", name: "JavaScript Basics (Variables)", icon: "🔤" },
        { id: "objects", name: "Objects", icon: "📦" },
        { id: "arrays", name: "Arrays", icon: "🗂️" },
        { id: "functions", name: "Functions", icon: "⚡" },
        { id: "factory", name: "Factory Pattern", icon: "🏭" },
        { id: "singleton", name: "Singleton Pattern", icon: "🔒" }
    ];

    const user = getCurrentUser();
    const storageKey = "activityChecklist_" + user.id;

    let completed = getFromStorage(storageKey) || [];

    const checklist = document.createElement("div");
    checklist.style.cssText =
        "background:#f8f9fa;padding:20px;border-radius:12px;margin-top:25px;";

    checklist.innerHTML = `
        <h3 style="color:#0f3460;margin-bottom:8px;">
            📋 Activity 1 and 2 Checklist
        </h3>
        <p style="color:#666;margin-bottom:15px;">
            Check each topic as you complete your lessons.
        </p>

        <div id="activityChecklistItems"></div>

        <div style="margin-top:18px;">
            <div style="height:12px;background:#e0e0e0;border-radius:10px;overflow:hidden;">
                <div id="activityChecklistProgress"
                    style="height:100%;width:0%;background:#0f3460;transition:width .3s;">
                </div>
            </div>

            <p id="activityChecklistCount"
                style="color:#0f3460;font-weight:700;margin-top:8px;">
            </p>
        </div>
    `;

    container.appendChild(checklist);

    const itemsContainer =
        document.getElementById("activityChecklistItems");

    topics.forEach(topic => {
        const label = document.createElement("label");
        label.style.cssText =
            "display:flex;align-items:center;gap:10px;padding:10px;background:white;border-radius:8px;margin-bottom:8px;cursor:pointer;";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed.includes(topic.id);

        const text = document.createElement("span");
        text.textContent = topic.icon + " " + topic.name;

        label.appendChild(checkbox);
        label.appendChild(text);
        itemsContainer.appendChild(label);

        checkbox.addEventListener("change", function() {
            if (this.checked) {
                if (!completed.includes(topic.id)) {
                    completed.push(topic.id);
                }
            } else {
                completed = completed.filter(id => id !== topic.id);
            }

            saveToStorage(storageKey, completed);
            updateProgress();
        });
    });

    function updateProgress() {
        const count = completed.length;
        const percentage = (count / topics.length) * 100;

        document.getElementById("activityChecklistProgress")
            .style.width = percentage + "%";

        document.getElementById("activityChecklistCount")
            .textContent =
            count + " of " + topics.length +
            " topics completed (" + percentage.toFixed(0) + "%)";
    }

    updateProgress();
}
