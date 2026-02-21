let username = "";
let dateJournal = [];

function startApp() {
  username = document.getElementById("username").value;
  if (!username) return alert("Enter your name 💖");

  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("loadingScreen").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("loadingScreen").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
    document.getElementById("welcomeText").innerText =
      "Welcome to TruLub, " + username + " 💕";
  }, 2000);
}

function openSection(id) {
  document.getElementById("home").classList.add("hidden");
  document.getElementById(id).classList.remove("hidden");
}

function goHome() {
  document.querySelectorAll(".feature-box").forEach(sec =>
    sec.classList.add("hidden")
  );
  document.getElementById("home").classList.remove("hidden");
}

async function callAI(prompt) {
  try {
    const res = await fetch("/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    
    const text = await res.text();
    if (!text) throw new Error("Empty response");
    
    const data = JSON.parse(text);
    if (!res.ok) throw new Error(data?.error || "API Error");
    if (!data.result) throw new Error("No result");
    
    return data.result;
  } catch (error) {
    console.error("API Error:", error);
    alert("Error: " + error.message + " 💔");
    throw error;
  }
}

function typeWriter(element, text) {
  element.innerHTML = marked.parse(text);
}

async function generateDate() {
  const mood = document.getElementById("moodInput").value;
  if (!mood) {
    alert("Please enter your mood 💭");
    return;
  }
  
  const container = document.getElementById("dateCards");
  container.innerHTML = "<p>Generating romantic ideas... ✨</p>";
  
  try {
    const result = await callAI(
      `Create 5-6 romantic date ideas for mood: ${mood}. Format as a table with columns:
      | # | Date Idea | Why It's Romantic | How To Do It (brief) |
      For each idea, keep descriptions brief (1-2 sentences max). Make it romantic and actionable.`
    );

    const htmlContent = marked.parse(result);
    container.innerHTML = `<div class="content-box">${htmlContent}</div>`;
    confettiBurst();
  } catch (error) {
    container.innerHTML = "<p>Failed to generate ideas 💔</p>";
  }
}

async function generateConflict() {
  const output = document.getElementById("conflictOutput");
  output.innerHTML = "<p>Generating advice... ✨</p>";
  
  try {
    const result = await callAI(
      `Give relationship advice for couples. Include:
      - 5-6 communication tips (brief, actionable)
      - Quick conflict resolution ideas
      Make each tip 1-2 sentences. Use headers and bullet points.`
    );
    typeWriter(output, result);
  } catch (error) {
    output.innerHTML = "Failed to generate advice 💔";
  }
}

async function submitMood() {
  const mood = document.getElementById("afterMood").value;
  if (!mood) {
    alert("Please enter your mood 💭");
    return;
  }
  
  const output = document.getElementById("moodResponse");
  output.innerHTML = "<p>Generating response... ✨</p>";
  
  try {
    const result = await callAI(
      `${username} felt "${mood}" after their date. Write a warm response (200 words):
      - Acknowledge their feeling
      - Why it's special
      - What made it memorable
      - How to keep that feeling alive
      Be genuine and romantic.`
    );
    typeWriter(output, result);
  } catch (error) {
    output.innerHTML = "Failed to generate response 💔";
  }
}

function addMoment() {
  const input = document.getElementById("momentInput");
  const moment = input.value.trim();
  
  if (!moment) {
    alert("Please write a moment! 💭");
    return;
  }
  
  dateJournal.push(moment);
  input.value = "";
  displayMoments();
}

function displayMoments() {
  const list = document.getElementById("momentsList");
  
  if (dateJournal.length === 0) {
    list.innerHTML = "<p style='color: #999; text-align: center;'>No moments logged yet. Share your special moments! ✨</p>";
    return;
  }
  
  list.innerHTML = "<h3 style='color: #ff1493; margin-top: 0;'>Your Special Moments 💕</h3>" +
    dateJournal.map((moment, index) => `
      <div style="background: white; padding: 12px; margin: 8px 0; border-radius: 10px; border-left: 4px solid #ff1493; position: relative;">
        <p style="color: #333; margin: 0; word-wrap: break-word;">${moment}</p>
        <button onclick="removeMoment(${index})" style="position: absolute; right: 10px; top: 10px; background: #ff1493; color: white; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer; font-size: 12px;">✕</button>
      </div>
    `).join("");
}

function removeMoment(index) {
  dateJournal.splice(index, 1);
  displayMoments();
}

function clearMoments() {
  if (confirm("Are you sure you want to clear all moments? 💔")) {
    dateJournal = [];
    displayMoments();
  }
}

function downloadJournal() {
  if (dateJournal.length === 0) {
    alert("No moments to save! 💭");
    return;
  }
  
  const journalText = `Date Moments Journal - ${username}\n${'='.repeat(50)}\n\n` +
    dateJournal.map((moment, i) => `${i + 1}. ${moment}`).join('\n\n') +
    `\n\n${'='.repeat(50)}\nSaved on: ${new Date().toLocaleString()}\n💕 TruLub - Your Love Guide 💕`;
  
  const element = document.createElement('a');
  element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(journalText));
  element.setAttribute('download', `TruLub_Journal_${username}.txt`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  
  alert("Journal saved! 💾");
}
