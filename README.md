# CoreSync — Multi-Core Process Scheduler
### B.Tech CSE Operating Systems Assignment

---

## 📁 Project Structure

```
coresync-scheduler/
│
├── index.html        ← Main HTML file (open this in browser)
├── style.css         ← All CSS styles
├── scheduler.js      ← Full simulation engine (algorithms + logic)
├── ui.js             ← All UI rendering functions
└── README.md         ← This file
```

---

## 🚀 How to Run

### Method 1 — Direct (Simplest)
Just double-click `index.html` — opens in your browser instantly. No setup needed.

### Method 2 — VS Code Live Server (Recommended)
1. Open VS Code
2. Install extension: **Live Server** by Ritwick Dey
3. Open the `coresync-scheduler` folder in VS Code
4. Right-click `index.html` → **"Open with Live Server"**
5. Browser opens at `http://127.0.0.1:5500`

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Start / Pause simulation |
| `R` | Reset everything |
| `A` | Add new process |
| `S` | Toggle Auto-Spawn |
| `Esc` | Close modal |

---

## 📚 Algorithms Implemented

| Algorithm | Type | Key Concept |
|-----------|------|-------------|
| FCFS | Global | First Come First Serve — arrival order |
| Round Robin | Global | Fixed time quantum, fair sharing |
| SJF | Global | Shortest burst time first |
| Priority | Global | Higher priority runs first + aging |
| Work Stealing | Per-Core | Idle cores pull from busy cores |
| Push Migration | Per-Core | Busy cores push to idle cores |

---

## 📊 Metrics Explained

- **Throughput** — Tasks completed per simulation tick
- **Avg Wait Time** — Mean ticks a task waits before first CPU access
- **Avg Turnaround** — Mean time from arrival to completion
- **CPU Variance** — Std deviation of core utilizations (lower = better balance)
- **Migrations** — Number of times tasks moved between cores
- **Imbalance Events** — Times load rebalancing was triggered

---

## 👨‍💻 Assignment Info

- **Topic:** Dynamic Multi-Core Load Balancing Scheduler
- **Concepts:** Process Scheduling, Load Balancing, Starvation Prevention
- **Stack:** HTML5 + CSS3 + Vanilla JavaScript (no frameworks)
