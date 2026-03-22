function loadHistory() {
  const weekList = document.getElementById("weekList");
  const monthList = document.getElementById("monthList");
  const olderList = document.getElementById("olderList");

  weekList.innerHTML = "";
  monthList.innerHTML = "";
  olderList.innerHTML = "";

  let history = JSON.parse(localStorage.getItem("history")) || [];
  const now = new Date();

  history.forEach((item, index) => {
    const itemDate = new Date(item.deletedAt);
    const diffDays = (now - itemDate) / (1000 * 60 * 60 * 24);

    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${item.text}</strong><br>
      <small>${itemDate.toLocaleString()}</small><br><br>
      <button onclick="restoreTask(${index})">Restore</button>
      <button onclick="deleteForever(${index})">Delete</button>
    `;

    if (diffDays <= 7) {
      weekList.appendChild(li);
    } else if (diffDays <= 30) {
      monthList.appendChild(li);
    } else {
      olderList.appendChild(li);
    }
  });
}

/* 🔄 RESTORE */
function restoreTask(index) {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let notes = JSON.parse(localStorage.getItem("notes")) || [];

  const item = history[index];

  // ✅ RESTORE BASED ON TYPE
  if (item.type === "task") {
    tasks.push({
      id: Date.now(),
      text: item.text,
      date: item.date || "",
      done: false
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  else if (item.type === "note") {
    notes.push({
      title: item.title,
      text: item.text
    });

    localStorage.setItem("notes", JSON.stringify(notes));
  }

  // remove from history
  history.splice(index, 1);
  localStorage.setItem("history", JSON.stringify(history));
  window.location.href = "board.html";

  loadHistory();
}

/* ❌ DELETE FOREVER */
function deleteForever(index) {
  let history = JSON.parse(localStorage.getItem("history")) || [];

  history.splice(index, 1);

  localStorage.setItem("history", JSON.stringify(history));

  loadHistory();
}

/* CLEAR ALL */
function clearHistory() {
  localStorage.removeItem("history");
  loadHistory();
}

function goBack() {
  window.location.href = "Dashboard.html";
}

loadHistory();