const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { spawn } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(__dirname, "public");
const memoryDir = path.join(root, ".auto-memory");
const profilesDir = path.join(memoryDir, "profiles");
const activeProfilePath = path.join(memoryDir, "active-profile.txt");
const port = Number(process.env.PORT || 8787);
const host = process.env.HOST || "127.0.0.1";
const profileFields = [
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

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".zip": "application/zip",
  ".woff2": "font/woff2",
  ".otf": "font/otf"
};

if (!fs.existsSync(memoryDir)) fs.mkdirSync(memoryDir, { recursive: true });
if (!fs.existsSync(profilesDir)) fs.mkdirSync(profilesDir, { recursive: true });

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, { "content-type": type });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

function safeJoin(base, target) {
  const resolved = path.resolve(base, target || ".");
  if (!resolved.startsWith(base)) return null;
  return resolved;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", chunk => {
      data += chunk;
      if (data.length > 12_000_000) {
        req.destroy();
        reject(new Error("Request body too large"));
      }
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

function listFiles(dirName) {
  const dir = safeJoin(root, dirName);
  if (!dir || !fs.existsSync(dir)) return [];
  const items = [];
  const walk = current => {
    for (const item of fs.readdirSync(current, { withFileTypes: true })) {
      if (item.name === ".DS_Store" || item.name === ".gitkeep") continue;
      const full = path.join(current, item.name);
      if (item.isDirectory()) {
        walk(full);
      } else {
        const stat = fs.statSync(full);
        items.push({
          name: item.name,
          path: path.relative(root, full),
          size: stat.size,
          modified: stat.mtime.toISOString()
        });
      }
    }
  };
  walk(dir);
  return items.sort((a, b) => b.modified.localeCompare(a.modified));
}

function profilePath() {
  return path.join(memoryDir, "creator-profile.md");
}

function slugify(value) {
  const slug = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "profile";
}

function getActiveProfileId() {
  if (fs.existsSync(activeProfilePath)) {
    const id = fs.readFileSync(activeProfilePath, "utf8").trim();
    if (id) return id;
  }
  return "demo-brand";
}

function activeProfileFile(id = getActiveProfileId()) {
  return path.join(profilesDir, `${slugify(id)}.md`);
}

function parseProfile(content) {
  const fields = {};
  for (const key of profileFields) fields[key] = "";
  for (const line of String(content || "").split("\n")) {
    const match = line.match(/^\*\*(.*?)(?::)?\*\*:?\s*(.*?)$/);
    if (!match) continue;
    const key = match[1].replace(/:$/, "").trim();
    if (!profileFields.includes(key)) continue;
    fields[key] = match[2].trim();
  }
  return fields;
}

function ensureProfiles() {
  const currentProfilePath = profilePath();
  const activeId = getActiveProfileId();
  const activeFile = activeProfileFile(activeId);

  if (!fs.existsSync(activeFile) && fs.existsSync(currentProfilePath)) {
    const current = fs.readFileSync(currentProfilePath, "utf8");
    const fields = parseProfile(current);
    fields["معرف الهوية"] = activeId;
    fs.writeFileSync(activeFile, formatProfile(fields));
  }

  if (!fs.existsSync(currentProfilePath) && fs.existsSync(activeFile)) {
    fs.copyFileSync(activeFile, currentProfilePath);
  }

  if (!fs.existsSync(activeProfilePath)) fs.writeFileSync(activeProfilePath, activeId);
}

function formatProfile(fields) {
  const lines = [
    "---",
    "name: creator-profile",
    "description: هوية صانع المحتوى",
    "type: user",
    "---",
    ""
  ];

  for (const key of profileFields) {
    lines.push(`**${key}:** ${String(fields[key] || "").trim()}`);
  }

  return `${lines.join("\n")}\n`;
}

function saveProfile(fields, requestedId = getActiveProfileId()) {
  const id = slugify(fields["معرف الهوية"] || requestedId);
  fields["معرف الهوية"] = id;
  const content = formatProfile(fields);
  fs.writeFileSync(activeProfileFile(id), content);
  fs.writeFileSync(activeProfilePath, id);
  fs.writeFileSync(profilePath(), content);
  const outputsDir = path.join(root, "outputs");
  if (!fs.existsSync(outputsDir)) fs.mkdirSync(outputsDir, { recursive: true });
  fs.writeFileSync(path.join(outputsDir, `${id}-creator-profile.md`), content);
  return content;
}

function listProfiles() {
  ensureProfiles();
  const activeId = getActiveProfileId();
  return fs.readdirSync(profilesDir)
    .filter(file => file.endsWith(".md"))
    .map(file => {
      const id = path.basename(file, ".md");
      const content = fs.readFileSync(path.join(profilesDir, file), "utf8");
      const fields = parseProfile(content);
      return {
        id,
        name: fields["اسم الحساب"] || id,
        niche: fields["النيش"] || "",
        active: id === activeId
      };
    })
    .sort((a, b) => Number(b.active) - Number(a.active) || a.name.localeCompare(b.name));
}

function setActiveProfile(id) {
  const cleanId = slugify(id);
  const target = activeProfileFile(cleanId);
  if (!fs.existsSync(target)) throw new Error("الهوية غير موجودة");
  fs.writeFileSync(activeProfilePath, cleanId);
  fs.copyFileSync(target, profilePath());
  return fs.readFileSync(target, "utf8");
}

function buildPrompt(prompt) {
  const activeId = getActiveProfileId();
  return [
    "اشتغل داخل مشروع Content Engine بنفس تعليمات AGENTS.md والمهارات المحلية.",
    `استخدم الهوية النشطة فقط: ${activeId}. بياناتها موجودة في .auto-memory/creator-profile.md.`,
    "لو ملف الهوية يحتوي حقل اللوجو ومكان اللوجو، استخدمهما في التصميم كلما كان مناسباً.",
    "أي ملفات ناتجة احفظها داخل outputs/، وحافظ على العربية RTL ولهجة المستخدم.",
    "",
    prompt
  ].join("\n");
}

function codexArgs(prompt, json = false) {
  const args = [
    "exec",
    "--cd",
    root,
    "--sandbox",
    "workspace-write",
    "--skip-git-repo-check"
  ];
  if (json) args.push("--json");
  args.push(buildPrompt(prompt));
  return args;
}

function runCodex(prompt) {
  const fullPrompt = [
    "اشتغل داخل مشروع Content Engine بنفس تعليمات AGENTS.md والمهارات المحلية.",
    "أي ملفات ناتجة احفظها داخل outputs/، وحافظ على العربية RTL ولهجة المستخدم.",
    "",
    prompt
  ].join("\n");

  return new Promise((resolve, reject) => {
    const child = spawn(
      "codex",
      [
        "exec",
        "--cd",
        root,
        "--sandbox",
        "workspace-write",
        "--skip-git-repo-check",
        fullPrompt
      ],
      {
        cwd: root,
        stdio: ["ignore", "pipe", "pipe"]
      }
    );

    let stdout = "";
    let stderr = "";
    const timeout = setTimeout(() => {
      child.kill("SIGTERM");
      reject(new Error("Codex timed out after 12 minutes."));
    }, 1000 * 60 * 12);

    child.stdout.on("data", chunk => {
      stdout += chunk.toString();
    });
    child.stderr.on("data", chunk => {
      stderr += chunk.toString();
    });
    child.on("error", error => {
      clearTimeout(timeout);
      reject(error);
    });
    child.on("close", code => {
      clearTimeout(timeout);
      if (code !== 0) {
        reject(new Error([`codex exited with code ${code}`, stderr, stdout].filter(Boolean).join("\n")));
        return;
      }
      resolve({ stdout, stderr });
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  ensureProfiles();

  if (url.pathname === "/api/status") {
    const currentProfilePath = profilePath();
    const skillsPath = path.join(root, ".codex", "skills");
    send(res, 200, {
      root,
      hasProfile: fs.existsSync(currentProfilePath),
      profile: fs.existsSync(currentProfilePath) ? fs.readFileSync(currentProfilePath, "utf8") : "",
      activeProfileId: getActiveProfileId(),
      profiles: listProfiles(),
      outputs: listFiles("outputs"),
      brandAssets: listFiles("brand-assets"),
      skills: fs.existsSync(skillsPath) ? fs.readdirSync(skillsPath) : []
    });
    return;
  }

  if (url.pathname === "/api/profiles" && req.method === "GET") {
    send(res, 200, {
      activeProfileId: getActiveProfileId(),
      profiles: listProfiles()
    });
    return;
  }

  if (url.pathname === "/api/profiles/active" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const profile = setActiveProfile(body.id);
      send(res, 200, {
        success: true,
        profile,
        activeProfileId: getActiveProfileId(),
        profiles: listProfiles(),
        outputs: listFiles("outputs")
      });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname === "/api/profiles/create" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const id = slugify(body.id || body["اسم الحساب"] || "profile");
      const fields = {};
      for (const key of profileFields) fields[key] = "";
      fields["معرف الهوية"] = id;
      fields["اسم الحساب"] = body["اسم الحساب"] || id;
      fields["اللهجة"] = body["اللهجة"] || "مصرية";
      fields["المنصات"] = body["المنصات"] || "Instagram";
      fields["اللون الرئيسي"] = body["اللون الرئيسي"] || "#EF232D";
      fields["لون التمييز"] = body["لون التمييز"] || "#D8922B";
      fields["لون الخلفية"] = body["لون الخلفية"] || "#070707";
      fields["مكان اللوجو"] = body["مكان اللوجو"] || "أعلى اليمين";
      const profile = saveProfile(fields, id);
      send(res, 200, {
        success: true,
        profile,
        activeProfileId: getActiveProfileId(),
        profiles: listProfiles(),
        outputs: listFiles("outputs")
      });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname === "/api/logo" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const id = slugify(body.id || getActiveProfileId());
      const dataUrl = String(body.dataUrl || "");
      const match = dataUrl.match(/^data:(image\/(?:png|jpeg|webp|svg\+xml));base64,(.+)$/);
      if (!match) throw new Error("صيغة اللوجو غير مدعومة");
      const ext = match[1].includes("jpeg") ? "jpg" : match[1].includes("webp") ? "webp" : match[1].includes("svg") ? "svg" : "png";
      const dir = path.join(root, "brand-assets", "profiles", id);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      const logoPath = path.join(dir, `logo.${ext}`);
      fs.writeFileSync(logoPath, Buffer.from(match[2], "base64"));

      const activeFile = activeProfileFile(id);
      const current = fs.existsSync(activeFile) ? fs.readFileSync(activeFile, "utf8") : fs.readFileSync(profilePath(), "utf8");
      const fields = parseProfile(current);
      fields["معرف الهوية"] = id;
      fields["اللوجو"] = path.relative(root, logoPath);
      if (body["مكان اللوجو"]) fields["مكان اللوجو"] = body["مكان اللوجو"];
      const profile = saveProfile(fields, id);

      send(res, 200, {
        success: true,
        logo: fields["اللوجو"],
        profile,
        profiles: listProfiles(),
        outputs: listFiles("outputs")
      });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname === "/api/profile" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const fields = {};
      for (const key of profileFields) fields[key] = body[key] || "";
      const profile = saveProfile(fields, body["معرف الهوية"]);
      send(res, 200, {
        success: true,
        profile,
        activeProfileId: getActiveProfileId(),
        profiles: listProfiles(),
        outputs: listFiles("outputs")
      });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname === "/api/history") {
    const historyPath = path.join(memoryDir, "chat-history.json");
    if (req.method === "GET") {
      const history = fs.existsSync(historyPath) ? JSON.parse(fs.readFileSync(historyPath, "utf8")) : [];
      send(res, 200, history);
      return;
    }
    if (req.method === "POST") {
      const body = await readBody(req);
      JSON.parse(body || "[]");
      fs.writeFileSync(historyPath, body);
      send(res, 200, { success: true });
      return;
    }
  }

  if (url.pathname === "/api/delete" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      const target = safeJoin(path.join(root, "outputs"), String(body.path || "").replace(/^outputs\//, ""));
      if (!target || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        send(res, 404, { error: "الملف غير موجود" });
        return;
      }
      fs.unlinkSync(target);
      send(res, 200, { success: true, outputs: listFiles("outputs") });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname === "/api/chat-stream" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      if (!body.message || typeof body.message !== "string") {
        send(res, 400, "message is required", "text/plain; charset=utf-8");
        return;
      }

      res.writeHead(200, {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-cache",
        "x-content-type-options": "nosniff"
      });

      const child = spawn("codex", codexArgs(body.message, true), {
        cwd: root,
        stdio: ["ignore", "pipe", "pipe"]
      });

      let buffer = "";
      let stderr = "";
      let wroteMessage = false;
      const timeout = setTimeout(() => {
        child.kill("SIGTERM");
        res.write("\n\nانتهى وقت التنفيذ بعد 12 دقيقة.");
        res.end();
      }, 1000 * 60 * 12);

      child.stdout.on("data", chunk => {
        buffer += chunk.toString();
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || "";
        for (const line of lines) {
          if (!line.trim().startsWith("{")) continue;
          try {
            const event = JSON.parse(line);
            if (event.type === "item.completed" && event.item?.type === "agent_message") {
              wroteMessage = true;
              res.write(event.item.text || "");
            }
          } catch {
            // Ignore non-JSON CLI noise.
          }
        }
      });
      child.stderr.on("data", chunk => {
        stderr += chunk.toString();
      });
      child.on("error", error => {
        clearTimeout(timeout);
        res.write(`\nخطأ: ${error.message}`);
        res.end();
      });
      child.on("close", () => {
        clearTimeout(timeout);
        if (!wroteMessage && stderr.trim()) res.write(stderr.trim());
        res.end();
      });
    } catch (error) {
      send(res, 500, `خطأ في السيرفر: ${error.message}`, "text/plain; charset=utf-8");
    }
    return;
  }

  if (url.pathname === "/api/chat" && req.method === "POST") {
    try {
      const body = JSON.parse(await readBody(req));
      if (!body.message || typeof body.message !== "string") {
        send(res, 400, { error: "message is required" });
        return;
      }
      const result = await runCodex(body.message);
      send(res, 200, {
        reply: result.stdout.trim() || result.stderr.trim() || "تم التنفيذ.",
        outputs: listFiles("outputs")
      });
    } catch (error) {
      send(res, 500, { error: error.message });
    }
    return;
  }

  if (url.pathname.startsWith("/files/")) {
    const rel = decodeURIComponent(url.pathname.replace("/files/", ""));
    const file = safeJoin(root, rel);
    if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      send(res, 404, "Not found", "text/plain; charset=utf-8");
      return;
    }
    res.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
    return;
  }

  const requested = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
  const file = safeJoin(publicDir, requested);
  if (!file || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    send(res, 404, "Not found", "text/plain; charset=utf-8");
    return;
  }
  res.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Content Engine UI: http://${host}:${port}`);
});
