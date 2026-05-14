const profile = document.getElementById("profile");
const files = document.getElementById("files");
const count = document.getElementById("count");
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const message = document.getElementById("message");
const refresh = document.getElementById("refresh");
const clearHistoryBtn = document.getElementById("clear-history");
const editProfileBtn = document.getElementById("edit-profile");
const profileDialog = document.getElementById("profile-dialog");
const profileForm = document.getElementById("profile-form");
const profileFieldsEl = document.getElementById("profile-fields");
const closeProfileBtn = document.getElementById("close-profile");
const cancelProfileBtn = document.getElementById("cancel-profile");
const profileSelect = document.getElementById("profile-select");
const newProfileBtn = document.getElementById("new-profile");
const logoFile = document.getElementById("logo-file");
const openOutputsBtn = document.getElementById("open-outputs");
const outputsDialog = document.getElementById("outputs-dialog");
const closeOutputsBtn = document.getElementById("close-outputs");
const latestOutput = document.getElementById("latest-output");
const latestPreview = document.getElementById("latest-preview");
const downloadLatest = document.getElementById("download-latest");

let chatHistory = [];
let currentProfileText = "";
let currentProfileId = "";
let currentProfiles = [];
let currentOutputs = [];
const profileFieldNames = [
  "معرف الهوية",
  "اسم الحساب",
  "النيش",
  "الجمهور",
  "اللهجة",
  "المنصات",
  "أسلوب الكتابة",
  "اللون الرئيسي",
  "لون التمييز",
  "لون الخلفية",
  "طابع التصميم",
  "الخط",
  "مصدر الخط",
  "اللوجو",
  "مكان اللوجو"
];

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderMarkdown(text) {
  if (window.marked) return marked.parse(text || "");
  return `<pre>${escapeHtml(text || "")}</pre>`;
}

function renderProfile(text) {
  currentProfileText = text || "";
  if (!text) {
    profile.innerHTML = "<div class='p-card'>لسه مفيش ملف هوية.</div>";
    return;
  }

  let html = "";
  for (const line of text.split("\n")) {
    const match = line.match(/^\*\*(.*?)(?::)?\*\*:?\s*(.*?)$/);
    if (!match) continue;
    const key = match[1].replace(/:$/, "").trim();
    const val = match[2].trim();
    if (key === "معرف الهوية") currentProfileId = val;
    const isColor = /^#[0-9A-Fa-f]{3,8}$/.test(val);
    const isLogo = key === "اللوجو" && val;
    html += `
      <div class="p-card">
        <strong>${escapeHtml(key)}</strong>
        <span ${isColor ? 'class="color-value"' : ""}>
          ${isColor ? `<i class="color-swatch" style="background:${val}"></i>` : ""}
          ${isLogo ? `<img class="logo-mini" src="/files/${encodeURIComponent(val).replaceAll("%2F", "/")}" alt="">` : ""}
          ${escapeHtml(val)}
        </span>
      </div>
    `;
  }

  profile.innerHTML = html || "<div class='p-card'>الهوية غير منسقة بشكل صحيح.</div>";
}

function renderProfileSelector(profiles, activeId) {
  currentProfiles = profiles || [];
  currentProfileId = activeId || currentProfileId;
  profileSelect.innerHTML = "";
  for (const item of currentProfiles) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = item.active ? `${item.name} • نشطة` : item.name;
    option.selected = item.id === currentProfileId;
    profileSelect.appendChild(option);
  }
}

function parseProfile(text) {
  const fields = {};
  for (const key of profileFieldNames) fields[key] = "";

  for (const line of (text || "").split("\n")) {
    const match = line.match(/^\*\*(.*?)(?::)?\*\*:?\s*(.*?)$/);
    if (!match) continue;
    const key = match[1].replace(/:$/, "").trim();
    if (!profileFieldNames.includes(key)) continue;
    fields[key] = match[2].trim();
  }

  return fields;
}

function openProfileEditor() {
  const fields = parseProfile(currentProfileText);
  profileFieldsEl.innerHTML = "";

  for (const key of profileFieldNames) {
    const label = document.createElement("label");
    const isLong = ["النيش", "الجمهور", "أسلوب الكتابة", "طابع التصميم"].includes(key);
    const isColor = key.includes("لون") || key === "اللون الرئيسي";
    const input = document.createElement(isLong ? "textarea" : "input");
    input.name = key;
    input.value = fields[key] || "";
    input.dir = isColor ? "ltr" : "rtl";
    if (isColor) input.type = "text";
    if (isLong) input.rows = 3;
    label.innerHTML = `<span>${escapeHtml(key)}</span>`;
    label.appendChild(input);
    profileFieldsEl.appendChild(label);
  }

  profileDialog.showModal();
}

async function saveProfileFromForm(event) {
  event.preventDefault();
  const data = {};
  for (const key of profileFieldNames) {
    data[key] = profileForm.elements[key]?.value || "";
  }

  const res = await fetch("/api/profile", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data)
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    alert(result.error || "فشل حفظ الهوية");
    return;
  }

  if (logoFile.files[0]) {
    await uploadLogo(data["معرف الهوية"], logoFile.files[0], data["مكان اللوجو"]);
  }

  profileDialog.close();
  renderProfile(result.profile || "");
  renderProfileSelector(result.profiles || currentProfiles, result.activeProfileId);
  if (result.outputs) renderFiles(result.outputs);
  logoFile.value = "";
  await loadStatus();
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadLogo(id, file, logoPosition) {
  const dataUrl = await fileToDataUrl(file);
  const res = await fetch("/api/logo", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id, dataUrl, "مكان اللوجو": logoPosition })
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(result.error || "فشل رفع اللوجو");
  return result;
}

async function switchProfile(id) {
  const res = await fetch("/api/profiles/active", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ id })
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    alert(result.error || "فشل تغيير الهوية");
    return;
  }
  renderProfile(result.profile || "");
  renderProfileSelector(result.profiles || [], result.activeProfileId);
  if (result.outputs) renderFiles(result.outputs);
}

async function createProfile() {
  const name = prompt("اسم الشركة أو الهوية الجديدة؟");
  if (!name) return;
  const res = await fetch("/api/profiles/create", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ "اسم الحساب": name })
  });
  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    alert(result.error || "فشل إنشاء الهوية");
    return;
  }
  renderProfile(result.profile || "");
  renderProfileSelector(result.profiles || [], result.activeProfileId);
  if (result.outputs) renderFiles(result.outputs);
  openProfileEditor();
}

async function deleteFile(filePath, event) {
  event.preventDefault();
  event.stopPropagation();
  if (!confirm("متأكد إنك عايز تحذف الملف؟")) return;

  const res = await fetch("/api/delete", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ path: filePath })
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    alert(data.error || "فشل حذف الملف");
    return;
  }
  loadStatus();
}

function renderFiles(items) {
  currentOutputs = items || [];
  count.textContent = `${items.length} ملف`;
  files.innerHTML = "";

  for (const item of items) {
    const div = document.createElement("div");
    div.className = "file";
    const fileUrl = `/files/${encodeURIComponent(item.path).replaceAll("%2F", "/")}`;
    const isImage = /\.(png|jpe?g|webp|svg)$/i.test(item.name);

    div.innerHTML = `
      <a href="${fileUrl}" target="_blank" class="file-link">
        ${isImage ? `<img class="thumb" src="${fileUrl}" alt="">` : ""}
        <b>${escapeHtml(item.name)}</b>
        <span>${escapeHtml(item.path)}</span>
        <span>${formatSize(item.size)}</span>
      </a>
      <div class="file-actions">
        <button class="btn-secondary" type="button">عرض</button>
        <button type="button">حذف</button>
      </div>
    `;

    div.querySelector(".btn-secondary").addEventListener("click", event => {
      event.preventDefault();
      window.open(fileUrl, "_blank");
    });
    div.querySelector(".file-actions button:last-child").addEventListener("click", event => deleteFile(item.path, event));
    files.appendChild(div);
  }

  renderLatestPreview(items);
}

function renderLatestPreview(items) {
  const outputItems = items || [];
  const images = outputItems.filter(item => /\.(png|jpe?g|webp|svg)$/i.test(item.name)).slice(0, 10);
  const latestZip = outputItems.find(item => /\.zip$/i.test(item.name));
  const latestHtml = outputItems.find(item => /\.html$/i.test(item.name));

  latestPreview.innerHTML = "";
  if (images.length === 0 && !latestZip && !latestHtml) {
    latestOutput.hidden = true;
    return;
  }

  latestOutput.hidden = false;

  if (latestZip) {
    downloadLatest.hidden = false;
    downloadLatest.href = `/files/${encodeURIComponent(latestZip.path).replaceAll("%2F", "/")}`;
    downloadLatest.textContent = "تحميل بالكامل";
  } else if (latestHtml) {
    downloadLatest.hidden = false;
    downloadLatest.href = `/files/${encodeURIComponent(latestHtml.path).replaceAll("%2F", "/")}`;
    downloadLatest.textContent = "فتح آخر ملف";
  } else {
    downloadLatest.hidden = true;
  }

  for (const item of images) {
    const fileUrl = `/files/${encodeURIComponent(item.path).replaceAll("%2F", "/")}`;
    const a = document.createElement("a");
    a.className = "preview-thumb";
    a.href = fileUrl;
    a.target = "_blank";
    a.innerHTML = `<img src="${fileUrl}" alt=""><span>${escapeHtml(item.name)}</span>`;
    latestPreview.appendChild(a);
  }

  if (latestHtml && images.length === 0) {
    const fileUrl = `/files/${encodeURIComponent(latestHtml.path).replaceAll("%2F", "/")}`;
    const a = document.createElement("a");
    a.className = "preview-file";
    a.href = fileUrl;
    a.target = "_blank";
    a.textContent = latestHtml.name;
    latestPreview.appendChild(a);
  }
}

function appendCopyButton(container, text) {
  const btn = document.createElement("button");
  btn.className = "copy-btn";
  btn.type = "button";
  btn.textContent = "نسخ";
  btn.addEventListener("click", () => {
    navigator.clipboard.writeText(text);
    btn.textContent = "تم";
    setTimeout(() => {
      btn.textContent = "نسخ";
    }, 1600);
  });
  container.appendChild(btn);
}

function createMsgDiv(who, content = "") {
  const div = document.createElement("div");
  div.className = `msg ${who}`;

  if (who === "assistant") {
    div.classList.add("markdown");
    div.innerHTML = renderMarkdown(content);
    if (content) appendCopyButton(div, content);
  } else {
    div.textContent = content;
  }

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

async function loadHistory() {
  const res = await fetch("/api/history");
  chatHistory = await res.json();
  chat.innerHTML = "";

  if (chatHistory.length === 0) {
    createMsgDiv("assistant", "جاهز. اكتب طلبك أو اختار من الاختصارات.");
    return;
  }

  for (const item of chatHistory) {
    createMsgDiv("user", item.user);
    createMsgDiv("assistant", item.assistant);
  }
}

async function saveHistory() {
  await fetch("/api/history", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(chatHistory)
  });
}

async function loadStatus() {
  const res = await fetch("/api/status");
  const data = await res.json();
  currentProfileId = data.activeProfileId || "";
  renderProfileSelector(data.profiles || [], data.activeProfileId);
  renderProfile(data.profile);
  renderFiles(data.outputs || []);
}

async function sendPrompt(text) {
  createMsgDiv("user", text);
  const pendingDiv = createMsgDiv("assistant");
  pendingDiv.innerHTML = "<div class='loader'></div> جاري التفكير والتنفيذ...";

  try {
    const res = await fetch("/api/chat-stream", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: text })
    });

    if (!res.ok || !res.body) {
      const fallback = await res.text();
      throw new Error(fallback || "فشل الاتصال");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let fullText = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      fullText += decoder.decode(value, { stream: true });
      pendingDiv.innerHTML = renderMarkdown(fullText);
      chat.scrollTop = chat.scrollHeight;
    }

    appendCopyButton(pendingDiv, fullText);
    chatHistory.push({ user: text, assistant: fullText });
    await saveHistory();
    await loadStatus();
  } catch (error) {
    pendingDiv.textContent = `حصل خطأ:\n${error.message}`;
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = message.value.trim();
  if (!text) return;
  message.value = "";
  sendPrompt(text);
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    message.value = button.dataset.prompt;
    message.focus();
  });
});

clearHistoryBtn.addEventListener("click", async () => {
  if (!confirm("متأكد إنك عايز تمسح المحادثة؟")) return;
  chatHistory = [];
  await saveHistory();
  loadHistory();
});

openOutputsBtn.addEventListener("click", () => outputsDialog.showModal());
closeOutputsBtn.addEventListener("click", () => outputsDialog.close());
refresh.addEventListener("click", loadStatus);
profileSelect.addEventListener("change", event => switchProfile(event.target.value));
newProfileBtn.addEventListener("click", createProfile);
editProfileBtn.addEventListener("click", openProfileEditor);
profileForm.addEventListener("submit", saveProfileFromForm);
closeProfileBtn.addEventListener("click", () => profileDialog.close());
cancelProfileBtn.addEventListener("click", () => profileDialog.close());
loadStatus();
loadHistory();
