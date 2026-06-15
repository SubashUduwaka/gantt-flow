// --- Initial Project Data extracted from PDF ---
const INITIAL_TASKS = [
    {
        uid: "task-1",
        id: "1",
        name: "Phase 1: Sandbox Setup & Design",
        start: "2026-06-15",
        end: "2026-07-03",
        duration: 15,
        predecessors: "",
        type: "summary",
        phase: 1,
        desc: "Summary Task for Architectural & Environment Setup"
    },
    {
        uid: "task-1-1",
        id: "1.1",
        name: "Finalize Architecture & AST Specifications",
        start: "2026-06-15",
        end: "2026-06-19",
        duration: 5,
        predecessors: "",
        type: "task",
        phase: 1,
        desc: "Map core AST parsing specs and pipeline integration requirements."
    },
    {
        uid: "task-1-2",
        id: "1.2",
        name: "Build Docker Sandbox & Target SPA Testbeds",
        start: "2026-06-22",
        end: "2026-07-03",
        duration: 10,
        predecessors: "1.1",
        type: "task",
        phase: 1,
        desc: "Spin up isolated containers for React, Angular, and Vue vulnerable apps."
    },
    {
        uid: "task-m1",
        id: "M1",
        name: "Milestone: Target Sandbox Verified",
        start: "2026-07-03",
        end: "2026-07-03",
        duration: 0,
        predecessors: "1.2",
        type: "milestone",
        phase: 1,
        desc: "Deliverable D1: Multi-container sandbox environment running locally."
    },
    {
        uid: "task-2",
        id: "2",
        name: "Phase 2: Crawler Engine Development",
        start: "2026-07-06",
        end: "2026-07-31",
        duration: 20,
        predecessors: "1.2",
        type: "summary",
        phase: 2,
        desc: "Summary Task for Static Extraction Engineering"
    },
    {
        uid: "task-2-1",
        id: "2.1",
        name: "Develop Puppeteer/Playwright Instrumentation",
        start: "2026-07-06",
        end: "2026-07-17",
        duration: 10,
        predecessors: "1.2",
        type: "task",
        phase: 2,
        desc: "Code the headless browser layer to automatically hook public script chunks."
    },
    {
        uid: "task-2-2",
        id: "2.2",
        name: "Implement Regex Extraction & AST Trackers",
        start: "2026-07-20",
        end: "2026-07-31",
        duration: 10,
        predecessors: "2.1",
        type: "task",
        phase: 2,
        desc: "Create regex string matching logic to pull hidden paths from source code."
    },
    {
        uid: "task-m2",
        id: "M2",
        name: "Milestone: Crawler Pipeline Operational",
        start: "2026-07-31",
        end: "2026-07-31",
        duration: 0,
        predecessors: "2.2",
        type: "milestone",
        phase: 2,
        desc: "Deliverable D2: Script successfully outputs string arrays of hidden URIs."
    },
    {
        uid: "task-3",
        id: "3",
        name: "Phase 3: Core Schema Inference (ML/NLP)",
        start: "2026-08-03",
        end: "2026-09-04",
        duration: 25,
        predecessors: "2.2",
        type: "summary",
        phase: 3,
        desc: "Summary Task for Intelligent Modeling"
    },
    {
        uid: "task-3-1",
        id: "3.1",
        name: "Develop Parameter Semantic NLP Component",
        start: "2026-08-03",
        end: "2026-08-14",
        duration: 10,
        predecessors: "2.2",
        type: "task",
        phase: 3,
        desc: "Build NLP layer to parse, clean, and tokenize extracted parameter labels."
    },
    {
        uid: "task-3-2",
        id: "3.2",
        name: "Engineer ML Object Schema Predictor Module",
        start: "2026-08-17",
        end: "2026-08-28",
        duration: 10,
        predecessors: "3.1",
        type: "task",
        phase: 3,
        desc: "Train classification/clustering module to guess type schemas and payloads."
    },
    {
        uid: "task-3-3",
        id: "3.3",
        name: "Build Dynamic OpenAPI Schema Generator",
        start: "2026-08-31",
        end: "2026-09-04",
        duration: 5,
        predecessors: "3.2",
        type: "task",
        phase: 3,
        desc: "Script code to translate ML model outputs into valid OpenAPI JSON files."
    },
    {
        uid: "task-m3",
        id: "M3",
        name: "Milestone: Inference Engine Complete",
        start: "2026-09-04",
        end: "2026-09-04",
        duration: 0,
        predecessors: "3.3",
        type: "milestone",
        phase: 3,
        desc: "Deliverable D3: Synthesizer successfully outputs clean schema files."
    },
    {
        uid: "task-4",
        id: "4",
        name: "Phase 4: Context-Aware Active Fuzzer",
        start: "2026-09-07",
        end: "2026-10-02",
        duration: 20,
        predecessors: "3.3",
        type: "summary",
        phase: 4,
        desc: "Summary Task for Active Testing Pipeline"
    },
    {
        uid: "task-4-1",
        id: "4.1",
        name: "Build HTTP Schema Mutation Engine",
        start: "2026-09-07",
        end: "2026-09-18",
        duration: 10,
        predecessors: "3.3",
        type: "task",
        phase: 4,
        desc: "Code payload generation modules leveraging the newly inferred schemas."
    },
    {
        uid: "task-4-2",
        id: "4.2",
        name: "Develop Target Logical Flaw Testing Suite",
        start: "2026-09-21",
        end: "2026-09-25",
        duration: 5,
        predecessors: "4.1",
        type: "task",
        phase: 4,
        desc: "Build logic targeting BOLA and BOPLA privilege mutations specifically."
    },
    {
        uid: "task-4-3",
        id: "4.3",
        name: "Integrate Automated CSV/JSON Logger",
        start: "2026-09-28",
        end: "2026-10-02",
        duration: 5,
        predecessors: "4.2",
        type: "task",
        phase: 4,
        desc: "Create monitoring wrapper to output trial logs directly to structured files."
    },
    {
        uid: "task-m4",
        id: "M4",
        name: "Milestone: Security Framework Integrated",
        start: "2026-10-02",
        end: "2026-10-02",
        duration: 0,
        predecessors: "4.3",
        type: "milestone",
        phase: 4,
        desc: "Deliverable D4: Full pipeline fully linked (Crawl -> Schema -> Fuzz -> Log)."
    },
    {
        uid: "task-5",
        id: "5",
        name: "Phase 5: Empirical Evaluation & Thesis",
        start: "2026-10-05",
        end: "2026-11-13",
        duration: 30,
        predecessors: "4.3",
        type: "summary",
        phase: 5,
        desc: "Summary Task for Evaluation, Analysis & Writing"
    },
    {
        uid: "task-5-1",
        id: "5.1",
        name: "Run 30 Automated Experimental Trials",
        start: "2026-10-05",
        end: "2026-10-16",
        duration: 10,
        predecessors: "4.3",
        type: "task",
        phase: 5,
        desc: "Execute framework against React, Angular, Vue blocks across 30 passes."
    },
    {
        uid: "task-5-2",
        id: "5.2",
        name: "Execute Statistical Data Analysis Metrics",
        start: "2026-10-19",
        end: "2026-10-23",
        duration: 5,
        predecessors: "5.1",
        type: "task",
        phase: 5,
        desc: "Compute precision, recall, F1-scores, and run independent t-tests."
    },
    {
        uid: "task-5-3",
        id: "5.3",
        name: "Write, Finalize & Proofread Dissertation",
        start: "2026-10-26",
        end: "2026-11-13",
        duration: 15,
        predecessors: "5.2",
        type: "task",
        phase: 5,
        desc: "Finalize all write-ups, clean repository documentation, and verify styling."
    },
    {
        uid: "task-m5",
        id: "M5",
        name: "Milestone: Academic Proposal Submitted",
        start: "2026-11-13",
        end: "2026-11-13",
        duration: 0,
        predecessors: "5.3",
        type: "milestone",
        phase: 5,
        desc: "Deliverable D5: Final dissertation paper and clean tool build ready."
    }
];

// --- App State Management ---
let tasks = [];
let selectedTaskUid = null;
let zoomLevel = "days"; // "days", "weeks", "months"
let filterPhase = "all";
let filterType = "all"; // "all", "milestones"
let searchQuery = "";
let projectStartDate = null;
let projectEndDate = null;
let dayWidth = 32; // Column width in pixels for Days zoom mode

// --- Date Helpers ---
function parseDate(str) {
    return new Date(str + "T00:00:00");
}

function formatDate(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function getDurationInDays(start, end) {
    const diffTime = parseDate(end) - parseDate(start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 ? diffDays : 0;
}

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
    loadData();
    setupEventListeners();
    render();
});

// --- LocalStorage Integration ---
function loadData() {
    const saved = localStorage.getItem("gantt_flow_tasks");
    if (saved) {
        try {
            tasks = JSON.parse(saved);
        } catch (e) {
            tasks = [...INITIAL_TASKS];
        }
    } else {
        tasks = JSON.parse(JSON.stringify(INITIAL_TASKS));
    }
}

function saveData() {
    localStorage.setItem("gantt_flow_tasks", JSON.stringify(tasks));
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Search Box
    document.getElementById("search-input").addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase();
        render();
    });

    // Zoom Buttons
    document.querySelectorAll("#zoom-group button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll("#zoom-group button").forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            zoomLevel = e.target.dataset.zoom;
            // update dayWidth factor based on zoom
            if (zoomLevel === "days") dayWidth = 32;
            else if (zoomLevel === "weeks") dayWidth = 10;
            else if (zoomLevel === "months") dayWidth = 2.5;
            render();
        });
    });

    // Phase Filters
    document.querySelectorAll("#phase-filters button").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const isMilestonesTag = e.target.classList.contains("tag-milestone");
            
            if (isMilestonesTag) {
                const wasActive = e.target.classList.contains("active");
                e.target.classList.toggle("active", !wasActive);
                filterType = !wasActive ? "milestones" : "all";
            } else {
                document.querySelectorAll("#phase-filters button:not(.tag-milestone)").forEach(b => b.classList.remove("active"));
                e.target.classList.add("active");
                filterPhase = e.target.dataset.phase;
            }
            render();
        });
    });

    // Add Task Button
    document.getElementById("btn-add-task").addEventListener("click", () => {
        const newUid = "task-" + Date.now();
        const newTask = {
            uid: newUid,
            id: String(tasks.length + 1),
            name: "New Task Name",
            start: formatDate(projectStartDate || new Date()),
            end: formatDate(projectStartDate || new Date()),
            duration: 1,
            predecessors: "",
            type: "task",
            phase: 1,
            desc: "Add details here"
        };
        tasks.push(newTask);
        saveData();
        render();
        selectTask(newUid);
        showToast("New task created");
    });

    // Reset Data Button
    document.getElementById("btn-reset").addEventListener("click", () => {
        if (confirm("Are you sure you want to reset all tasks to the original PDF timeline? All your current edits will be lost.")) {
            tasks = JSON.parse(JSON.stringify(INITIAL_TASKS));
            selectedTaskUid = null;
            closeDrawer();
            saveData();
            render();
            showToast("Timeline reset successfully");
        }
    });

    // Theme Toggle
    document.getElementById("theme-toggle").addEventListener("click", () => {
        const html = document.documentElement;
        const currentTheme = html.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", nextTheme);
        
        const sun = document.querySelector(".sun-icon");
        const moon = document.querySelector(".moon-icon");
        if (nextTheme === "dark") {
            sun.style.display = "block";
            moon.style.display = "none";
        } else {
            sun.style.display = "none";
            moon.style.display = "block";
        }
    });

    // Drawer Form Inputs Sync
    const startInput = document.getElementById("edit-task-start");
    const endInput = document.getElementById("edit-task-end");
    const durInput = document.getElementById("edit-task-duration");
    
    const updateDurationField = () => {
        if (startInput.value && endInput.value) {
            const dur = getDurationInDays(startInput.value, endInput.value);
            durInput.value = dur;
        }
    };
    
    startInput.addEventListener("change", updateDurationField);
    endInput.addEventListener("change", updateDurationField);

    // Form Submit
    document.getElementById("task-edit-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const uid = document.getElementById("edit-task-uid").value;
        const taskIdx = tasks.findIndex(t => t.uid === uid);
        
        if (taskIdx > -1) {
            const prevId = tasks[taskIdx].id;
            const newId = document.getElementById("edit-task-id").value.trim();
            
            // Check for ID duplicates
            if (newId !== prevId && tasks.some(t => t.id === newId)) {
                showToast("Error: WBS ID already exists", true);
                return;
            }

            tasks[taskIdx].id = newId;
            tasks[taskIdx].name = document.getElementById("edit-task-name").value;
            tasks[taskIdx].start = startInput.value;
            tasks[taskIdx].end = endInput.value;
            tasks[taskIdx].duration = Number(durInput.value);
            tasks[taskIdx].predecessors = document.getElementById("edit-task-predecessors").value;
            tasks[taskIdx].type = document.getElementById("edit-task-type").value;
            tasks[taskIdx].desc = document.getElementById("edit-task-desc").value;
            
            // Deduce phase from id prefix
            const firstChar = newId.charAt(0);
            if (firstChar >= '1' && firstChar <= '5') {
                tasks[taskIdx].phase = parseInt(firstChar);
            } else if (newId.toUpperCase().startsWith("M")) {
                const milestoneNum = newId.charAt(1);
                if (milestoneNum >= '1' && milestoneNum <= '5') {
                    tasks[taskIdx].phase = parseInt(milestoneNum);
                }
            }

            // If summary row shifted, we do not auto shift subtasks (standard Gantt allows user adjustments), 
            // but we can recalculate summary dates based on children if standard.
            recalculateSummaryTasks();
            
            saveData();
            render();
            closeDrawer();
            showToast("Task updated successfully");
        }
    });

    // Delete Task Button
    document.getElementById("btn-delete-task").addEventListener("click", () => {
        const uid = document.getElementById("edit-task-uid").value;
        if (uid && confirm("Are you sure you want to delete this task?")) {
            tasks = tasks.filter(t => t.uid !== uid);
            selectedTaskUid = null;
            closeDrawer();
            saveData();
            render();
            showToast("Task deleted");
        }
    });

    // Close Drawer
    document.getElementById("btn-close-drawer").addEventListener("click", closeDrawer);
}

// --- Dynamic Summary Tasks Computation ---
function recalculateSummaryTasks() {
    // Standard behavior: Find all "summary" tasks and update their start, end, and duration
    // based on subtasks that have IDs starting with their prefix (e.g. subtasks of "1" are "1.1", "1.2", "M1").
    tasks.forEach(task => {
        if (task.type === "summary") {
            const prefix = task.id + ".";
            const milestonePrefix = "M" + task.id;
            
            const subtasks = tasks.filter(t => t.uid !== task.uid && (t.id.startsWith(prefix) || t.id === milestonePrefix));
            
            if (subtasks.length > 0) {
                let minStart = subtasks[0].start;
                let maxEnd = subtasks[0].end;
                
                subtasks.forEach(sub => {
                    if (sub.start < minStart) minStart = sub.start;
                    if (sub.end > maxEnd) maxEnd = sub.end;
                });
                
                task.start = minStart;
                task.end = maxEnd;
                task.duration = getDurationInDays(minStart, maxEnd);
            }
        }
    });
}

// --- Render Operations ---
function render() {
    // 1. Recalculate Min & Max Dates of the Timeline
    calculateProjectDateBounds();
    
    // 2. Filter tasks
    const filteredTasks = getFilteredTasks();
    
    // 3. Render left and right panels
    renderLeftTaskGrid(filteredTasks);
    renderRightTimelineGrid(filteredTasks);
    
    // 4. Update Stats
    updateProjectStats();
    
    // 5. Draw dependency lines (needs to happen after elements are in DOM to calculate positions)
    setTimeout(() => {
        drawDependencyConnections(filteredTasks);
    }, 50);
}

function calculateProjectDateBounds() {
    if (tasks.length === 0) {
        projectStartDate = new Date();
        projectEndDate = new Date();
        return;
    }
    
    let minDate = parseDate(tasks[0].start);
    let maxDate = parseDate(tasks[0].end);
    
    tasks.forEach(t => {
        const start = parseDate(t.start);
        const end = parseDate(t.end);
        if (start < minDate) minDate = start;
        if (end > maxDate) maxDate = end;
    });
    
    // Pad dates: start from Monday of min week, and pad end by 7 days
    const minDay = minDate.getDay();
    const minOffset = minDay === 0 ? 6 : minDay - 1; // offset to Monday
    minDate.setDate(minDate.getDate() - minOffset - 7); // pad additional 7 days
    
    maxDate.setDate(maxDate.getDate() + 14); // pad additional 14 days
    
    projectStartDate = minDate;
    projectEndDate = maxDate;
}

function getFilteredTasks() {
    // Sort tasks logically by WBS number: i.e. 1, 1.1, 1.2, M1, 2, 2.1...
    const sortedTasks = [...tasks].sort((a, b) => {
        return a.id.localeCompare(b.id, undefined, { numeric: true, sensitivity: 'base' });
    });
    
    return sortedTasks.filter(task => {
        // Query filter
        const matchesQuery = task.name.toLowerCase().includes(searchQuery) || 
                             task.id.toLowerCase().includes(searchQuery) ||
                             (task.desc && task.desc.toLowerCase().includes(searchQuery));
        if (!matchesQuery) return false;
        
        // Phase Filter
        if (filterPhase !== "all" && String(task.phase) !== String(filterPhase)) return false;
        
        // Milestone filter
        if (filterType === "milestones" && task.type !== "milestone") return false;
        
        return true;
    });
}

function renderLeftTaskGrid(filtered) {
    const container = document.getElementById("tasks-list-container");
    container.innerHTML = "";
    
    filtered.forEach(task => {
        const row = document.createElement("div");
        row.className = `task-row ${task.type === "summary" ? "summary" : ""} ${task.uid === selectedTaskUid ? "selected" : ""}`;
        row.dataset.uid = task.uid;
        
        let indicatorClass = `phase-${task.phase}`;
        if (task.type === "milestone") indicatorClass = "phase-milestone";
        
        row.innerHTML = `
            <div class="col-id">${task.id}</div>
            <div class="col-name">
                <span class="phase-indicator ${indicatorClass}"></span>
                ${task.name}
            </div>
            <div class="col-dates">${formatReadableDateRange(task.start, task.end, task.type === "milestone")}</div>
            <div class="col-duration">${task.type === "milestone" ? "Milestone" : task.duration + " d"}</div>
        `;
        
        row.addEventListener("click", () => selectTask(task.uid));
        container.appendChild(row);
    });
}

function formatReadableDateRange(start, end, isMilestone) {
    const s = parseDate(start);
    const options = { month: 'short', day: 'numeric' };
    if (isMilestone) {
        return s.toLocaleDateString('en-US', options);
    }
    const e = parseDate(end);
    return `${s.toLocaleDateString('en-US', options)} - ${e.toLocaleDateString('en-US', options)}`;
}

function renderRightTimelineGrid(filtered) {
    const headerContainer = document.getElementById("gantt-timeline-header");
    const rowsContainer = document.getElementById("gantt-rows-container");
    const gridOverlay = document.getElementById("gantt-grid-overlay");
    
    headerContainer.innerHTML = "";
    rowsContainer.innerHTML = "";
    gridOverlay.innerHTML = "";
    
    const daysTotal = Math.ceil((projectEndDate - projectStartDate) / (1000 * 60 * 60 * 24));
    
    // --- 1. RENDER GRID COLUMNS OVERLAY & HEADER TICKS ---
    let tickHtml = "";
    let monthHtml = "";
    
    let currentMonth = -1;
    let currentMonthWidth = 0;
    let currentMonthName = "";
    
    let gridColsHtml = "";
    
    const todayStr = formatDate(new Date());
    
    for (let i = 0; i < daysTotal; i++) {
        const date = new Date(projectStartDate);
        date.setDate(projectStartDate.getDate() + i);
        
        const month = date.getMonth();
        const year = date.getFullYear();
        const dayName = date.toLocaleDateString('en-US', { weekday: 'narrow' });
        const dayNum = date.getDate();
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;
        const dateStr = formatDate(date);
        
        // Months Header tracking
        if (currentMonth !== month) {
            if (currentMonthWidth > 0) {
                monthHtml += `<div class="month-cell" style="width: ${currentMonthWidth}px">${currentMonthName}</div>`;
            }
            currentMonth = month;
            currentMonthName = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
            currentMonthWidth = 0;
        }
        
        // Increment width depending on Zoom Level
        if (zoomLevel === "days") {
            currentMonthWidth += dayWidth;
            tickHtml += `<div class="tick-cell ${isWeekend ? 'weekend' : ''}" style="width: ${dayWidth}px" title="${date.toLocaleDateString()}">${dayNum}</div>`;
            gridColsHtml += `<div class="grid-col ${isWeekend ? 'weekend' : ''} ${dateStr === todayStr ? 'today-line' : ''}" style="width: ${dayWidth}px"></div>`;
        } else {
            // In weeks or months zoom, we don't render daily columns/ticks. We group them.
            if (zoomLevel === "weeks" && i % 7 === 0) {
                currentMonthWidth += dayWidth * 7;
                const weekLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
                tickHtml += `<div class="tick-cell" style="width: ${dayWidth * 7}px">${weekLabel}</div>`;
                gridColsHtml += `<div class="grid-col ${dateStr === todayStr ? 'today-line' : ''}" style="width: ${dayWidth * 7}px"></div>`;
            } else if (zoomLevel === "months" && dayNum === 1) {
                // Approximate monthly widths
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                currentMonthWidth += dayWidth * daysInMonth;
                const monthLabel = date.toLocaleDateString('en-US', { month: 'short' });
                tickHtml += `<div class="tick-cell" style="width: ${dayWidth * daysInMonth}px">${monthLabel}</div>`;
                gridColsHtml += `<div class="grid-col" style="width: ${dayWidth * daysInMonth}px"></div>`;
            }
        }
    }
    
    // Add last month
    if (currentMonthWidth > 0) {
        monthHtml += `<div class="month-cell" style="width: ${currentMonthWidth}px">${currentMonthName}</div>`;
    }
    
    headerContainer.innerHTML = `
        <div class="timeline-header-months">${monthHtml}</div>
        <div class="timeline-header-ticks">${tickHtml}</div>
    `;
    
    gridOverlay.innerHTML = gridColsHtml;
    
    // Set matching width for the scrollable container body
    const totalWidth = daysTotal * dayWidth;
    document.getElementById("gantt-svg-connections").style.width = totalWidth + "px";
    gridOverlay.style.width = totalWidth + "px";
    rowsContainer.style.width = totalWidth + "px";
    
    // --- 2. RENDER GANTT BARS/ROWS ---
    filtered.forEach(task => {
        const row = document.createElement("div");
        row.className = `gantt-timeline-row ${task.uid === selectedTaskUid ? 'selected' : ''}`;
        row.dataset.uid = task.uid;
        
        // Calculate offsets
        const taskStart = parseDate(task.start);
        const taskEnd = parseDate(task.end);
        
        const startDiff = Math.floor((taskStart - projectStartDate) / (1000 * 60 * 60 * 24));
        const duration = Math.max(1, Math.ceil((taskEnd - taskStart) / (1000 * 60 * 60 * 24)) + 1);
        
        const leftOffset = startDiff * dayWidth;
        const barWidth = duration * dayWidth;
        
        if (task.type === "milestone") {
            // Milestone diamond marker
            row.innerHTML = `
                <div class="gantt-milestone" 
                     style="left: ${leftOffset - 8}px; top: 16px;" 
                     data-uid="${task.uid}"
                     title="${task.name}: ${task.start}">
                </div>
                <div class="gantt-bar-label" style="left: ${leftOffset + 12}px;">${task.name}</div>
            `;
        } else {
            // Standard or Summary Bar
            let barStyleClass = `phase-${task.phase}`;
            if (task.type === "summary") barStyleClass = "summary-bar";
            
            row.innerHTML = `
                <div class="gantt-bar ${barStyleClass}" 
                     style="left: ${leftOffset}px; width: ${barWidth}px;" 
                     data-uid="${task.uid}">
                     ${barWidth > 60 ? task.name : ''}
                </div>
                ${barWidth <= 60 ? `<div class="gantt-bar-label" style="left: ${leftOffset + barWidth + 8}px;">${task.name}</div>` : ''}
            `;
        }
        
        // Clicks
        row.addEventListener("click", () => selectTask(task.uid));
        rowsContainer.appendChild(row);
    });
}

// --- Select Task & Drawer Operations ---
function selectTask(uid) {
    selectedTaskUid = uid;
    
    // highlight left and right rows
    document.querySelectorAll(".task-row").forEach(r => r.classList.toggle("selected", r.dataset.uid === uid));
    document.querySelectorAll(".gantt-timeline-row").forEach(r => r.classList.toggle("selected", r.dataset.uid === uid));
    
    const task = tasks.find(t => t.uid === uid);
    if (task) {
        document.getElementById("edit-task-uid").value = task.uid;
        document.getElementById("edit-task-id").value = task.id;
        document.getElementById("edit-task-name").value = task.name;
        document.getElementById("edit-task-start").value = task.start;
        document.getElementById("edit-task-end").value = task.end;
        document.getElementById("edit-task-duration").value = task.duration;
        document.getElementById("edit-task-predecessors").value = task.predecessors;
        document.getElementById("edit-task-type").value = task.type;
        document.getElementById("edit-task-desc").value = task.desc || "";
        
        // Highlight active connections in the SVG
        highlightDependencyLines(task.id);
        
        openDrawer();
    }
}

function openDrawer() {
    document.getElementById("detail-drawer").classList.add("open");
}

function closeDrawer() {
    document.getElementById("detail-drawer").classList.remove("open");
    selectedTaskUid = null;
    document.querySelectorAll(".task-row").forEach(r => r.classList.remove("selected"));
    document.querySelectorAll(".gantt-timeline-row").forEach(r => r.classList.remove("selected"));
    
    // remove highlight on dependency lines
    document.querySelectorAll(".gantt-dependency-line").forEach(l => l.classList.remove("active"));
}

// --- Draw Dependency Lines (SVGs) ---
function drawDependencyConnections(filtered) {
    const svg = document.getElementById("gantt-svg-connections");
    svg.innerHTML = ""; // clear
    
    const filteredUids = filtered.map(t => t.uid);
    
    filtered.forEach((task, index) => {
        if (!task.predecessors) return;
        
        // Parse predecessors (can be comma-separated list like "1.1, 1.2")
        const predIds = task.predecessors.split(",").map(id => id.trim());
        
        predIds.forEach(predId => {
            const predTask = tasks.find(t => t.id === predId);
            if (!predTask) return;
            
            // Render only if both tasks are visible in the filtered view
            if (!filteredUids.includes(predTask.uid) || !filteredUids.includes(task.uid)) return;
            
            // Get elements to compute coordinates
            const predRowIdx = filtered.findIndex(t => t.uid === predTask.uid);
            const succRowIdx = index;
            
            if (predRowIdx === -1 || succRowIdx === -1) return;
            
            // Heights & positions
            const predY = predRowIdx * 48 + 24; // middle of row
            const succY = succRowIdx * 48 + 24;
            
            // Calculate X coordinates
            const predStart = parseDate(predTask.start);
            const predEnd = parseDate(predTask.end);
            const predDaysOffset = Math.floor((predStart - projectStartDate) / (1000 * 60 * 60 * 24));
            const predDaysDur = Math.max(1, Math.ceil((predEnd - predStart) / (1000 * 60 * 60 * 24)) + 1);
            
            let predEndX = (predDaysOffset + predDaysDur) * dayWidth;
            if (predTask.type === "milestone") {
                predEndX = predDaysOffset * dayWidth;
            }
            
            const succStart = parseDate(task.start);
            const succDaysOffset = Math.floor((succStart - projectStartDate) / (1000 * 60 * 60 * 24));
            
            let succStartX = succDaysOffset * dayWidth;
            if (task.type === "milestone") {
                succStartX = succDaysOffset * dayWidth - 8;
            }
            
            // Draw Orthogonal line route
            // End of predecessor -> Right 12px -> Down/Up to row -> Right to successor
            const controlX = predEndX + 12;
            
            let pathD = "";
            if (succStartX >= controlX) {
                // Standard forward route: Right -> Vertical -> Right
                pathD = `M ${predEndX} ${predY} 
                         H ${controlX} 
                         V ${succY} 
                         H ${succStartX}`;
            } else {
                // Loop back route: predecessor ends AFTER successor starts
                // Go right -> down/up to mid-row height -> left -> down/up to successor -> right
                const midY = (predY + succY) / 2;
                pathD = `M ${predEndX} ${predY}
                         H ${predEndX + 8}
                         V ${midY}
                         H ${succStartX - 8}
                         V ${succY}
                         H ${succStartX}`;
            }
            
            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            path.setAttribute("d", pathD);
            path.setAttribute("class", "gantt-dependency-line");
            path.setAttribute("data-from", predTask.id);
            path.setAttribute("data-to", task.id);
            
            // Arrow marker on end
            path.setAttribute("marker-end", "url(#arrow)");
            
            svg.appendChild(path);
        });
    });
    
    // Add Marker SVG definition for arrowheads if not present
    let defs = svg.querySelector("defs");
    if (!defs) {
        defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        defs.innerHTML = `
            <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1.5 L 6 5 L 0 8.5 z" fill="context-stroke" />
            </marker>
        `;
        svg.appendChild(defs);
    }
}

function highlightDependencyLines(taskId) {
    document.querySelectorAll(".gantt-dependency-line").forEach(line => {
        const from = line.getAttribute("data-from");
        const to = line.getAttribute("data-to");
        
        if (from === taskId || to === taskId) {
            line.classList.add("active");
        } else {
            line.classList.remove("active");
        }
    });
}

// --- Project Statistics updates ---
function updateProjectStats() {
    // Total duration: from earliest start date to latest end date
    const summaryPhases = tasks.filter(t => t.type === "summary");
    let days = 0;
    if (projectStartDate && projectEndDate) {
        days = getDurationInDays(formatDate(projectStartDate), formatDate(projectEndDate));
        // Subtract timeline padding offsets (7 + 14 days)
        days = Math.max(0, days - 21);
    }
    
    const taskCount = tasks.filter(t => t.type !== "summary" && t.type !== "milestone").length;
    const milestoneCount = tasks.filter(t => t.type === "milestone").length;
    
    document.getElementById("stat-total-days").innerText = `${days} Days`;
    document.getElementById("stat-task-count").innerText = String(taskCount);
    document.getElementById("stat-milestones-count").innerText = String(milestoneCount);
}

// --- Toast Notifications helper ---
function showToast(message, isError = false) {
    const toast = document.getElementById("toast-notification");
    toast.innerText = message;
    toast.className = `toast ${isError ? 'error' : ''} show`;
    
    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}
