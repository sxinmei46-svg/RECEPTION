const STORAGE_KEYS = {
  applications: "meetingReception.applications.v1",
  profile: "meetingReception.profile.v1",
  role: "meetingReception.role.v1"
};

const DEFAULT_PROFILE = {
  name: "",
  department: "",
  employeeId: "",
  position: "",
  phone: "",
  email: ""
};

const RECEPTION_STANDARDS = {
  S: {
    title: "高规格保障",
    scope: "公司级重要会议、年度尾牙/经营分析会、重要战略商讨、政府/园区重要沟通、关键客户或高层来访。",
    rules: "需要公司总监级别以上人员参与，或来访方为重要客户、高级管理人员、投资人、战略合作伙伴等。",
    visit: "可根据业务需求申请公司会议室及参观路线；涉及展厅、办公区、制造中心等区域应提前审批并确认保密要求。",
    traffic: "市内可安排公司车/协议商务车；机场、高铁站、跨城接送按需申请，建议单次不超过 500 元/车，特殊情况走审批。",
    hotel: "建议 500-800 元/间/夜；特别重要宾客可申请更高标准，超过 800 元须审批。",
    meeting: "席卡、座位牌、茶饮、水果、会场设备、会议指引、接待物料、拍照记录等。",
    meal: "公司内用餐不超过 100 元/人；公司外用餐不超过 500 元/人。",
    gift: "默认不超过 600 元/人；仅限品牌文化、科技体验、地域文化类纪念品；超 600 元最高 1000 元须审批。",
    value: "可定制接待物料、接待礼包，并按来宾需求提供休闲体验。"
  },
  A: {
    title: "标准商务接待",
    scope: "部门级战略会议、客户/合作伙伴来访、供应商中高层来访、重要业务交流。",
    rules: "一般客户及重要供应商中级以上管理人员，或对公司发展战略有较大影响的来访。",
    visit: "可申请会议室和指定参观路线；重要核心保密区域原则上不安排参观。",
    traffic: "市内安排公司车/协议商务车，建议单次不超过 300 元/车；跨城交通按需求审批。",
    hotel: "建议 350-500 元/间/夜，优先协议酒店；超过 500 元须负责人审批。",
    meeting: "席卡、基础茶饮、水果、会场设备、会议指引等。",
    meal: "公司内用餐不超过 80 元/人；公司外用餐不超过 300 元/人。",
    gift: "300-500 元/人，以耳机周边、品牌纪念品、文化礼盒为主；不得现金、卡券、贵重物品。",
    value: "按需准备品牌物料、参观路线、简易茶歇或拍照记录。"
  },
  B: {
    title: "高效轻量接待",
    scope: "部门研讨会、日常业务沟通、普通供应商来访、一般客户接待。",
    rules: "主管级及以下部门成员陪同，资源以高效、轻量、必要为原则。",
    visit: "原则上安排会议室内交流；如需参观，按标准路线申请。",
    traffic: "原则集中接送或来宾自理；短途网约车/停车等不超过 100 元/人/天；不安排跨城交通。",
    hotel: "原则自理；如确需安排，不超过 250-400 元/间/夜。",
    meeting: "会议室、投影仪、无线网络、基础会议设备。",
    meal: "公司内不超过 50 元/人；公司外原则不安排，特殊情况不超过 100 元/人。",
    gift: "不超过 200 元/人，优先低值品牌纪念品、如笔记本、徽章、水杯等。",
    value: "一般不安排增值体验。"
  }
};

const SCENARIOS = [
  {
    id: "customer",
    name: "客户来访交流",
    recommended: "A",
    summary: "客户到访沟通需求、产品体验、项目交流、合作推进。重要客户或客户高层可升级为 S。",
    resources: ["会议室", "欢迎屏", "茶歇", "用餐", "参观路线"]
  },
  {
    id: "partner",
    name: "合作伙伴来访",
    recommended: "A",
    summary: "合作伙伴商务交流、联合项目沟通、品牌/市场/渠道协同。战略级伙伴可升级为 S。",
    resources: ["会议室", "席卡", "茶歇", "品牌物料"]
  },
  {
    id: "supplier",
    name: "供应商接待",
    recommended: "B",
    summary: "供应商日常沟通、项目对齐、评审交流。供应商中高层或重大合作事项建议 A。",
    resources: ["会议室", "矿泉水", "基础设备"]
  },
  {
    id: "government",
    name: "政府/园区单位沟通",
    recommended: "S",
    summary: "政府、园区、监管、行业协会、高校医院等单位到访。需提前确认合规边界和保密要求。",
    resources: ["接待方案", "参观路线", "会场布置", "合规审查"]
  },
  {
    id: "importantMeeting",
    name: "重要会议保障",
    recommended: "S",
    summary: "公司级重要会议、经营分析会、战略会议、年度活动等，强调流程、物料、会场和服务保障。",
    resources: ["主视觉", "座位表", "会务指引", "茶歇", "设备联调"]
  },
  {
    id: "dailyVisit",
    name: "参观交流/日常来访",
    recommended: "B",
    summary: "日常参观、部门沟通、轻量业务交流，以高效承接和标准化流程为主。",
    resources: ["会议室", "标准路线", "矿泉水"]
  }
];

const state = {
  applications: [],
  profile: { ...DEFAULT_PROFILE },
  role: "applicant",
  dashboardFilter: { start: "", end: "" }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function safeJsonParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn("JSON parse failed", error);
    return fallback;
  }
}

function loadState() {
  state.profile = { ...DEFAULT_PROFILE, ...safeJsonParse(localStorage.getItem(STORAGE_KEYS.profile), DEFAULT_PROFILE) };
  state.applications = safeJsonParse(localStorage.getItem(STORAGE_KEYS.applications), []);
  state.role = localStorage.getItem(STORAGE_KEYS.role) || "applicant";
}

function saveApplications() {
  localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(state.applications));
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function formatDateTime(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.replace("T", " ");
  const pad = (num) => String(num).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function toDatetimeLocal(date = new Date()) {
  const pad = (num) => String(num).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.slice(0, 10) || value;
  const pad = (num) => String(num).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function generateApplicationNo() {
  const now = new Date();
  const pad = (num) => String(num).padStart(2, "0");
  const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MR-${stamp}-${random}`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function switchTab(tabId) {
  $$(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === tabId));
  $$(".view").forEach((view) => view.classList.toggle("active-view", view.id === tabId));
  if (tabId === "dashboard") {
    renderDashboard();
  }
  if (tabId === "feedback") {
    renderFeedbackSelect();
    renderFeedbackList();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStandards() {
  const tbody = $("#standardsTableBody");
  tbody.innerHTML = Object.entries(RECEPTION_STANDARDS).map(([level, item]) => `
    <tr>
      <td>${level}</td>
      <td><strong>${escapeHtml(item.title)}</strong><br>${escapeHtml(item.rules)}</td>
      <td>${escapeHtml(item.scope)}</td>
      <td>${escapeHtml(item.visit)}</td>
      <td>${escapeHtml(item.traffic)}</td>
      <td>${escapeHtml(item.hotel)}</td>
      <td>${escapeHtml(item.meeting)}</td>
      <td>${escapeHtml(item.meal)}</td>
      <td>${escapeHtml(item.gift)}</td>
      <td>${escapeHtml(item.value)}</td>
    </tr>
  `).join("");
}

function renderSceneOptions() {
  const select = $("#scene");
  const selected = select.value;
  select.innerHTML = '<option value="">请选择</option>' + SCENARIOS.map((scene) => `<option value="${escapeHtml(scene.name)}">${escapeHtml(scene.name)}</option>`).join("");
  select.value = selected;
}

function renderScenarios() {
  const container = $("#scenarioCards");
  container.innerHTML = SCENARIOS.map((scene) => `
    <article class="scenario-card">
      <div class="scenario-meta">
        <span class="badge ${scene.recommended.toLowerCase()}">建议 ${scene.recommended}</span>
        ${scene.resources.map((resource) => `<span class="badge">${escapeHtml(resource)}</span>`).join("")}
      </div>
      <h3>${escapeHtml(scene.name)}</h3>
      <p>${escapeHtml(scene.summary)}</p>
      <button class="outline-btn" type="button" data-apply-scenario="${escapeHtml(scene.id)}">套用到提报表</button>
    </article>
  `).join("");
}

function renderProfileFields() {
  $("#applicantName").value = state.profile.name || "";
  $("#applicantDepartment").value = state.profile.department || "";
  $("#applicantEmployeeId").value = state.profile.employeeId || "";
  $("#applicantPosition").value = state.profile.position || "";
  $("#applicantPhone").value = state.profile.phone || "";
  $("#applicantEmail").value = state.profile.email || "";
}

function openProfileDialog() {
  $("#profileName").value = state.profile.name || "";
  $("#profileDepartment").value = state.profile.department || "";
  $("#profileEmployeeId").value = state.profile.employeeId || "";
  $("#profilePosition").value = state.profile.position || "";
  $("#profilePhone").value = state.profile.phone || "";
  $("#profileEmail").value = state.profile.email || "";
  $("#profileDialog").showModal();
}

function saveProfileFromDialog() {
  state.profile = {
    name: $("#profileName").value.trim(),
    department: $("#profileDepartment").value.trim(),
    employeeId: $("#profileEmployeeId").value.trim(),
    position: $("#profilePosition").value.trim(),
    phone: $("#profilePhone").value.trim(),
    email: $("#profileEmail").value.trim()
  };
  saveProfile();
  renderProfileFields();
  $("#profileDialog").close();
  showToast("申请人信息已保存");
}

function updateLevelHelper() {
  const level = $("#receptionType").value || "A";
  const standard = RECEPTION_STANDARDS[level];
  const helper = $("#levelHelper");
  helper.innerHTML = [
    ["等级定位", `${level} ${standard.title}`],
    ["交通/住宿", `${standard.traffic} ${standard.hotel}`],
    ["会务/用餐", `${standard.meeting} ${standard.meal}`],
    ["礼品合规", standard.gift]
  ].map(([title, text]) => `
    <div class="helper-card">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(text)}</p>
    </div>
  `).join("");
  renderTaskPreview();
}

function inferRecommendedLevel() {
  const topic = $("#topic").value;
  const leader = $("#hostLeader").value;
  const visitorProfile = $("#visitorProfile").value;
  const scene = $("#scene").value;
  const ourCount = Number($("#ourCount").value || 0);
  const visitorCount = Number($("#visitorCount").value || 0);
  const text = `${topic} ${leader} ${visitorProfile} ${scene}`.toLowerCase();
  const sKeywords = ["ceo", "董事", "总裁", "总经理", "副总", "战略", "政府", "园区", "监管", "重要", "年度", "经营分析", "投资人"];
  const aKeywords = ["客户", "合作", "伙伴", "中高层", "评审", "商务", "项目"];
  if (sKeywords.some((keyword) => text.includes(keyword.toLowerCase())) || ourCount + visitorCount >= 30) return "S";
  if (aKeywords.some((keyword) => text.includes(keyword.toLowerCase())) || ourCount + visitorCount >= 12) return "A";
  return "B";
}

function getTeaBreak() {
  return {
    singleFruit: { checked: $("#teaSingleFruit").checked, qty: Number($("#teaSingleFruitQty").value || 0) },
    doubleFruit: { checked: $("#teaDoubleFruit").checked, qty: Number($("#teaDoubleFruitQty").value || 0) },
    fourFruit: { checked: $("#teaFourFruit").checked, qty: Number($("#teaFourFruitQty").value || 0) },
    starbucks: { checked: $("#teaStarbucks").checked, qty: Number($("#teaStarbucksQty").value || 0), note: $("#teaStarbucksNote").value.trim() },
    water: { checked: $("#teaWater").checked, qty: Number($("#teaWaterQty").value || 0) }
  };
}

function hasTeaBreak(teaBreak) {
  return Object.values(teaBreak || {}).some((item) => item.checked || item.qty > 0 || item.note);
}

function teaBreakText(teaBreak) {
  if (!teaBreak) return "";
  const parts = [];
  if (teaBreak.singleFruit?.checked) parts.push(`单人份水果 ${teaBreak.singleFruit.qty || 0} 份`);
  if (teaBreak.doubleFruit?.checked) parts.push(`双人份水果 ${teaBreak.doubleFruit.qty || 0} 份`);
  if (teaBreak.fourFruit?.checked) parts.push(`4 人份水果 ${teaBreak.fourFruit.qty || 0} 份`);
  if (teaBreak.starbucks?.checked) parts.push(`星巴克咖啡 ${teaBreak.starbucks.qty || 0} 份${teaBreak.starbucks.note ? `（${teaBreak.starbucks.note}）` : ""}`);
  if (teaBreak.water?.checked) parts.push(`矿泉水 ${teaBreak.water.qty || 0} 瓶`);
  return parts.join("；");
}

function getFormApplication() {
  const form = $("#meetingForm");
  const formData = new FormData(form);
  const editingId = $("#editingId").value;
  const existing = editingId ? state.applications.find((item) => item.id === editingId) : null;
  const level = formData.get("receptionType") || "A";
  const now = new Date().toISOString();
  const teaBreak = getTeaBreak();
  const application = {
    id: editingId || crypto.randomUUID?.() || generateApplicationNo(),
    applicationNo: formData.get("applicationNo") || generateApplicationNo(),
    applicationTime: existing?.applicationTime || new Date().toISOString(),
    updatedAt: now,
    status: existing?.status || "待分工",
    applicant: {
      name: formData.get("applicantName") || "",
      department: formData.get("applicantDepartment") || "",
      employeeId: formData.get("applicantEmployeeId") || "",
      position: formData.get("applicantPosition") || "",
      phone: formData.get("applicantPhone") || "",
      email: formData.get("applicantEmail") || ""
    },
    demand: {
      topic: formData.get("topic")?.trim() || "",
      visitorCompany: formData.get("visitorCompany")?.trim() || "",
      visitorProfile: formData.get("visitorProfile")?.trim() || "",
      hostLeader: formData.get("hostLeader")?.trim() || "",
      businessOwner: formData.get("businessOwner")?.trim() || "",
      ourCount: Number(formData.get("ourCount") || 0),
      visitorCount: Number(formData.get("visitorCount") || 0),
      startTime: formData.get("startTime") || "",
      endTime: formData.get("endTime") || "",
      workplace: formData.get("workplace") || "",
      scene: formData.get("scene") || "",
      receptionType: level,
      adminOwner: formData.get("adminOwner")?.trim() || ""
    },
    services: {
      invitationLink: formData.get("invitationLink")?.trim() || "",
      meetingRoom: formData.get("meetingRoom")?.trim() || "",
      roomBooked: $("#roomBooked").checked,
      welcomeScreen: formData.get("welcomeScreen")?.trim() || "",
      teaBreak,
      mealStandard: formData.get("mealStandard") || "",
      mealCount: Number(formData.get("mealCount") || 0),
      mealNote: formData.get("mealNote")?.trim() || "",
      carArrangement: formData.get("carArrangement") || "否",
      carPlate: formData.get("carPlate")?.trim() || "",
      hotelArrangement: formData.get("hotelArrangement") || "否",
      giftNeed: formData.get("giftNeed") || "否",
      otherNeeds: formData.get("otherNeeds")?.trim() || ""
    },
    tasks: existing?.tasks || [],
    feedback: existing?.feedback || null
  };
  application.tasks = mergeGeneratedTasks(application, existing?.tasks || []);
  return application;
}

function taskTemplate(title, description, owner = "", dueOffsetDays = 1) {
  return {
    id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`,
    title,
    description,
    owner,
    dueOffsetDays,
    dueDate: "",
    status: "待处理",
    note: ""
  };
}

function calculateDueDate(startTime, offsetDays) {
  if (!startTime) return "";
  const date = new Date(startTime);
  if (Number.isNaN(date.getTime())) return "";
  date.setDate(date.getDate() - offsetDays);
  return formatDate(date.toISOString());
}

function buildGeneratedTasks(application) {
  const level = application.demand.receptionType;
  const services = application.services;
  const tasks = [];
  tasks.push(taskTemplate("接待方案确认", "确认来访背景、接待等级、参会人员、动线、会议议程、费用标准和合规要求。", application.demand.adminOwner || "会务专员", 3));
  tasks.push(taskTemplate("会议室与设备", services.roomBooked ? `确认会议室 ${services.meetingRoom || "未填写"} 布置、投影、网络、麦克风、座位。` : "请先在钉钉会议室系统预订，并多预约 20 分钟供布置。", application.demand.adminOwner || "行政接口人", 2));
  if (services.invitationLink) {
    tasks.push(taskTemplate("邀请函制作/发送", `使用邀请函模板确认内容并发送：${services.invitationLink}`, application.demand.businessOwner || "申请人", 3));
  }
  if (services.welcomeScreen) {
    tasks.push(taskTemplate("欢迎屏制作", `根据欢迎屏内容制作并在指定区域展示：${services.welcomeScreen}`, application.demand.adminOwner || "会务专员", 2));
  }
  if (hasTeaBreak(services.teaBreak)) {
    tasks.push(taskTemplate("茶歇准备", `茶歇需求：${teaBreakText(services.teaBreak)}`, application.demand.adminOwner || "会务专员", 1));
  }
  if (services.mealStandard || services.mealCount) {
    tasks.push(taskTemplate("用餐安排", `标准：${mealStandardText(services.mealStandard)}；人数：${services.mealCount || application.demand.ourCount + application.demand.visitorCount || "待确认"}；备注：${services.mealNote || "无"}`, application.demand.adminOwner || "会务专员", 2));
  }
  if (services.carArrangement !== "否" || services.carPlate) {
    tasks.push(taskTemplate("车辆与通行", `商务车接送：${services.carArrangement}；外来车牌：${services.carPlate || "待确认"}`, application.demand.adminOwner || "行政接口人", 2));
  }
  if (services.hotelArrangement !== "否") {
    tasks.push(taskTemplate("酒店住宿", `住宿安排：${services.hotelArrangement}；请按 ${level} 级住宿标准确认酒店和审批。`, application.demand.adminOwner || "会务专员", 3));
  }
  if (services.giftNeed !== "否" || ["S", "A"].includes(level)) {
    tasks.push(taskTemplate("礼品/物料合规确认", `礼品需求：${services.giftNeed}；请按 ${level} 级标准确认预算和敏感对象合规边界。`, application.demand.adminOwner || "会务专员", 3));
  }
  if (["S", "A"].includes(level)) {
    tasks.push(taskTemplate("席卡/座位/指引", "确认席卡、座位表、楼层指引、访客接待动线和现场签到。", application.demand.adminOwner || "会务专员", 2));
  }
  if (services.otherNeeds) {
    tasks.push(taskTemplate("其他专项需求", services.otherNeeds, application.demand.adminOwner || "会务专员", 2));
  }
  return tasks.map((task) => ({ ...task, dueDate: calculateDueDate(application.demand.startTime, task.dueOffsetDays) }));
}

function mergeGeneratedTasks(application, existingTasks) {
  const generated = buildGeneratedTasks(application);
  return generated.map((task) => {
    const same = existingTasks.find((item) => item.title === task.title);
    return same ? { ...task, id: same.id, owner: same.owner || task.owner, dueDate: same.dueDate || task.dueDate, status: same.status || task.status, note: same.note || "" } : task;
  });
}

function mealStandardText(value) {
  const map = {
    "50": "50 元/人/餐",
    "80": "80 元/人/餐",
    "100": "100 元/人/餐",
    "300": "外部用餐 300 元/人以内",
    "500": "外部用餐 500 元/人以内"
  };
  return map[value] || "待确认";
}

function renderTaskPreview() {
  const container = $("#taskPreview");
  if (!container) return;
  let application;
  try {
    application = getFormApplication();
  } catch (error) {
    container.innerHTML = '<div class="empty-state">填写会务需求后将自动生成任务预览。</div>';
    return;
  }
  const suggested = inferRecommendedLevel();
  const selected = $("#receptionType").value;
  const suggestion = suggested !== selected ? `<div class="notice-card warning" style="box-shadow:none;margin-bottom:10px;padding:12px;">系统建议等级为 <strong>${suggested}</strong>，当前选择为 <strong>${selected}</strong>。可根据实际来访对象和审批要求调整。</div>` : "";
  const tasks = buildGeneratedTasks(application);
  if (!tasks.length) {
    container.innerHTML = `${suggestion}<div class="empty-state">暂无任务，请填写会务服务项。</div>`;
    return;
  }
  container.innerHTML = suggestion + tasks.map((task) => `
    <div class="task-pill">
      <strong>${escapeHtml(task.title)}</strong>
      <span>${escapeHtml(task.description)}</span>
      <span>建议完成：${escapeHtml(task.dueDate || "待定")}</span>
    </div>
  `).join("");
}

function resetForm() {
  $("#meetingForm").reset();
  $("#editingId").value = "";
  $("#applicationNo").value = generateApplicationNo();
  $("#applicationTime").value = formatDateTime(new Date().toISOString());
  $("#invitationLink").value = "https://www.figma.com/design/CNLum4MNK70iazaiXRepjN/Untitled?node-id=0-1&p=f&t=0f4KR0H97dFs6x7F-0";
  $("#receptionType").value = "A";
  $("#carArrangement").value = "否";
  $("#hotelArrangement").value = "否";
  $("#giftNeed").value = "否";
  renderProfileFields();
  updateLevelHelper();
}

function fillForm(application) {
  $("#editingId").value = application.id;
  $("#applicationNo").value = application.applicationNo;
  $("#applicationTime").value = formatDateTime(application.applicationTime);
  $("#applicantName").value = application.applicant?.name || "";
  $("#applicantDepartment").value = application.applicant?.department || "";
  $("#applicantEmployeeId").value = application.applicant?.employeeId || "";
  $("#applicantPosition").value = application.applicant?.position || "";
  $("#applicantPhone").value = application.applicant?.phone || "";
  $("#applicantEmail").value = application.applicant?.email || "";
  const demand = application.demand || {};
  const services = application.services || {};
  $("#topic").value = demand.topic || "";
  $("#visitorCompany").value = demand.visitorCompany || "";
  $("#visitorProfile").value = demand.visitorProfile || "";
  $("#hostLeader").value = demand.hostLeader || "";
  $("#businessOwner").value = demand.businessOwner || "";
  $("#ourCount").value = demand.ourCount ?? "";
  $("#visitorCount").value = demand.visitorCount ?? "";
  $("#startTime").value = demand.startTime || "";
  $("#endTime").value = demand.endTime || "";
  $("#workplace").value = demand.workplace || "";
  $("#scene").value = demand.scene || "";
  $("#receptionType").value = demand.receptionType || "A";
  $("#adminOwner").value = demand.adminOwner || "";
  $("#invitationLink").value = services.invitationLink || "";
  $("#meetingRoom").value = services.meetingRoom || "";
  $("#roomBooked").checked = Boolean(services.roomBooked);
  $("#welcomeScreen").value = services.welcomeScreen || "";
  const tea = services.teaBreak || {};
  $("#teaSingleFruit").checked = Boolean(tea.singleFruit?.checked);
  $("#teaSingleFruitQty").value = tea.singleFruit?.qty || "";
  $("#teaDoubleFruit").checked = Boolean(tea.doubleFruit?.checked);
  $("#teaDoubleFruitQty").value = tea.doubleFruit?.qty || "";
  $("#teaFourFruit").checked = Boolean(tea.fourFruit?.checked);
  $("#teaFourFruitQty").value = tea.fourFruit?.qty || "";
  $("#teaStarbucks").checked = Boolean(tea.starbucks?.checked);
  $("#teaStarbucksQty").value = tea.starbucks?.qty || "";
  $("#teaStarbucksNote").value = tea.starbucks?.note || "";
  $("#teaWater").checked = Boolean(tea.water?.checked);
  $("#teaWaterQty").value = tea.water?.qty || "";
  $("#mealStandard").value = services.mealStandard || "";
  $("#mealCount").value = services.mealCount || "";
  $("#mealNote").value = services.mealNote || "";
  $("#carArrangement").value = services.carArrangement || "否";
  $("#carPlate").value = services.carPlate || "";
  $("#hotelArrangement").value = services.hotelArrangement || "否";
  $("#giftNeed").value = services.giftNeed || "否";
  $("#otherNeeds").value = services.otherNeeds || "";
  updateLevelHelper();
}

function validateApplication(application) {
  if (!application.applicant.name || !application.applicant.department) {
    return "请先维护申请人姓名和部门。";
  }
  if (!application.demand.topic) return "请填写会议主题。";
  if (!application.demand.visitorProfile) return "请填写来访嘉宾简介。";
  if (!application.demand.hostLeader) return "请填写我方接待主要领导。";
  if (!application.demand.startTime || !application.demand.endTime) return "请填写接待开始和结束时间。";
  if (new Date(application.demand.endTime) < new Date(application.demand.startTime)) return "接待结束时间不能早于开始时间。";
  if (!application.demand.workplace) return "请选择接待职场。";
  if (!application.demand.scene) return "请选择接待场景。";
  return "";
}

function submitApplication(event) {
  event.preventDefault();
  const application = getFormApplication();
  const error = validateApplication(application);
  if (error) {
    showToast(error);
    return;
  }
  const index = state.applications.findIndex((item) => item.id === application.id);
  if (index >= 0) {
    state.applications[index] = application;
  } else {
    state.applications.unshift(application);
  }
  saveApplications();
  renderRecords();
  renderFeedbackSelect();
  renderDashboard();
  showToast(index >= 0 ? "申请已更新" : "申请已保存并生成任务");
  if (index < 0) resetForm();
}

function levelBadge(level) {
  return `<span class="badge ${String(level || "").toLowerCase()}">${escapeHtml(level || "-")}</span>`;
}

function statusBadge(status) {
  const className = status === "处理中" ? "processing" : status === "已完成" ? "done" : status === "已归档" ? "archived" : "";
  return `<span class="status-badge ${className}">${escapeHtml(status || "待分工")}</span>`;
}

function getFilteredRecords() {
  const keyword = ($("#recordSearch")?.value || "").trim().toLowerCase();
  const type = $("#recordTypeFilter")?.value || "";
  const status = $("#recordStatusFilter")?.value || "";
  return state.applications.filter((app) => {
    const haystack = [app.applicationNo, app.demand?.topic, app.demand?.visitorCompany, app.demand?.hostLeader, app.demand?.businessOwner, app.demand?.adminOwner, app.applicant?.name].join(" ").toLowerCase();
    const matchesKeyword = !keyword || haystack.includes(keyword);
    const matchesType = !type || app.demand?.receptionType === type;
    const matchesStatus = !status || app.status === status;
    return matchesKeyword && matchesType && matchesStatus;
  });
}

function renderRecords() {
  const tbody = $("#recordsTableBody");
  const records = getFilteredRecords();
  if (!records.length) {
    tbody.innerHTML = '<tr><td colspan="8"><div class="empty-state">暂无申请记录。可先在上方提交会务需求，或导入 JSON 数据。</div></td></tr>';
    return;
  }
  tbody.innerHTML = records.map((app) => `
    <tr>
      <td><strong>${escapeHtml(app.applicationNo)}</strong><br><span class="muted">${formatDateTime(app.applicationTime)}</span></td>
      <td>${escapeHtml(app.demand?.topic || "-")}<br><span class="muted">${escapeHtml(app.demand?.scene || "-")}</span></td>
      <td>${levelBadge(app.demand?.receptionType)}</td>
      <td>${formatDateTime(app.demand?.startTime)}<br>${formatDateTime(app.demand?.endTime)}</td>
      <td>${escapeHtml(app.demand?.visitorCompany || "-")}</td>
      <td>${escapeHtml(app.demand?.workplace || "-")}</td>
      <td>${statusBadge(app.status)}</td>
      <td>
        <div class="row-actions">
          <button type="button" data-action="detail" data-id="${escapeHtml(app.id)}">详情/分工</button>
          <button type="button" data-action="edit" data-id="${escapeHtml(app.id)}">编辑</button>
          <button type="button" data-action="clone" data-id="${escapeHtml(app.id)}">复制</button>
          <button type="button" data-action="taskcsv" data-id="${escapeHtml(app.id)}">任务CSV</button>
          <button type="button" data-action="delete" data-id="${escapeHtml(app.id)}">删除</button>
        </div>
      </td>
    </tr>
  `).join("");
}

function findApplication(id) {
  return state.applications.find((item) => item.id === id);
}

function handleRecordAction(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  const action = button.dataset.action;
  const app = findApplication(id);
  if (!app) return;
  if (action === "detail") openRecordDialog(id);
  if (action === "edit") {
    fillForm(app);
    switchTab("submission");
    showToast("已加载申请，可继续编辑");
  }
  if (action === "clone") cloneApplication(id);
  if (action === "taskcsv") exportTasksCsv(app);
  if (action === "delete") deleteApplication(id);
}

function cloneApplication(id) {
  const app = findApplication(id);
  if (!app) return;
  const cloned = JSON.parse(JSON.stringify(app));
  cloned.id = crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`;
  cloned.applicationNo = generateApplicationNo();
  cloned.applicationTime = new Date().toISOString();
  cloned.updatedAt = new Date().toISOString();
  cloned.status = "待分工";
  cloned.feedback = null;
  cloned.tasks = buildGeneratedTasks(cloned);
  state.applications.unshift(cloned);
  saveApplications();
  renderRecords();
  renderFeedbackSelect();
  renderDashboard();
  showToast("已复制为新申请");
}

function deleteApplication(id) {
  const app = findApplication(id);
  if (!app) return;
  const ok = window.confirm(`确认删除申请 ${app.applicationNo}？此操作仅删除当前浏览器本地数据。`);
  if (!ok) return;
  state.applications = state.applications.filter((item) => item.id !== id);
  saveApplications();
  renderRecords();
  renderFeedbackSelect();
  renderFeedbackList();
  renderDashboard();
  showToast("申请已删除");
}

function openRecordDialog(id) {
  const app = findApplication(id);
  if (!app) return;
  const standard = RECEPTION_STANDARDS[app.demand?.receptionType] || RECEPTION_STANDARDS.A;
  const content = $("#recordDialogContent");
  content.innerHTML = `
    <div class="detail-grid">
      <div class="detail-cell"><span>申请编号</span><strong>${escapeHtml(app.applicationNo)}</strong></div>
      <div class="detail-cell"><span>会议主题</span><strong>${escapeHtml(app.demand?.topic || "-")}</strong></div>
      <div class="detail-cell"><span>接待等级</span>${levelBadge(app.demand?.receptionType)} ${escapeHtml(standard.title)}</div>
      <div class="detail-cell"><span>来访单位</span>${escapeHtml(app.demand?.visitorCompany || "-")}</div>
      <div class="detail-cell"><span>接待时间</span>${formatDateTime(app.demand?.startTime)} 至 ${formatDateTime(app.demand?.endTime)}</div>
      <div class="detail-cell"><span>职场/场景</span>${escapeHtml(app.demand?.workplace || "-")} / ${escapeHtml(app.demand?.scene || "-")}</div>
      <div class="detail-cell"><span>申请人</span>${escapeHtml(app.applicant?.name || "-")} / ${escapeHtml(app.applicant?.department || "-")}</div>
      <div class="detail-cell"><span>我方领导</span>${escapeHtml(app.demand?.hostLeader || "-")}</div>
      <div class="detail-cell"><span>参会人数</span>我方 ${app.demand?.ourCount || 0} 人，对方 ${app.demand?.visitorCount || 0} 人</div>
    </div>
    <div class="summary-box">
      <strong>服务需求：</strong>
      会议室：${escapeHtml(app.services?.meetingRoom || "待确认")}；欢迎屏：${escapeHtml(app.services?.welcomeScreen || "无")}；茶歇：${escapeHtml(teaBreakText(app.services?.teaBreak) || "无")}；用餐：${escapeHtml(mealStandardText(app.services?.mealStandard))}；车辆：${escapeHtml(app.services?.carArrangement || "否")}；酒店：${escapeHtml(app.services?.hotelArrangement || "否")}；礼品：${escapeHtml(app.services?.giftNeed || "否")}。
    </div>
    <div class="section-title-row">
      <div>
        <h3>任务分工单</h3>
        <p>可维护负责人、计划完成日期、任务状态和备注。保存后可导出 CSV。</p>
      </div>
      <label style="width:180px;">申请状态
        <select id="dialogStatus">
          ${["待分工", "处理中", "已完成", "已归档"].map((status) => `<option ${app.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </label>
    </div>
    <div class="table-wrap">
      <table class="data-table task-table">
        <thead>
          <tr><th>任务</th><th>说明</th><th>负责人</th><th>计划完成</th><th>状态</th><th>备注</th></tr>
        </thead>
        <tbody>
          ${(app.tasks || []).map((task, index) => `
            <tr data-task-index="${index}">
              <td><strong>${escapeHtml(task.title)}</strong></td>
              <td>${escapeHtml(task.description)}</td>
              <td><input data-task-field="owner" value="${escapeHtml(task.owner || "")}" /></td>
              <td><input data-task-field="dueDate" type="date" value="${escapeHtml(task.dueDate || "")}" /></td>
              <td>
                <select data-task-field="status">
                  ${["待处理", "处理中", "已完成", "已取消"].map((status) => `<option ${task.status === status ? "selected" : ""}>${status}</option>`).join("")}
                </select>
              </td>
              <td><textarea data-task-field="note" rows="2">${escapeHtml(task.note || "")}</textarea></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
    <div class="button-group end" style="margin-top:16px;">
      <button class="ghost-btn" type="button" id="printRecordBtn">打印详情</button>
      <button class="outline-btn" type="button" id="downloadRecordTasksBtn">导出任务 CSV</button>
      <button class="primary-btn" type="button" id="saveRecordTasksBtn">保存分工</button>
    </div>
  `;
  $("#saveRecordTasksBtn").addEventListener("click", () => saveRecordTasks(id));
  $("#downloadRecordTasksBtn").addEventListener("click", () => exportTasksCsv(app));
  $("#printRecordBtn").addEventListener("click", () => printRecord(app));
  $("#recordDialog").showModal();
}

function saveRecordTasks(id) {
  const app = findApplication(id);
  if (!app) return;
  app.status = $("#dialogStatus").value;
  $$("#recordDialogContent tr[data-task-index]").forEach((row) => {
    const index = Number(row.dataset.taskIndex);
    const task = app.tasks[index];
    if (!task) return;
    row.querySelectorAll("[data-task-field]").forEach((field) => {
      task[field.dataset.taskField] = field.value;
    });
  });
  app.updatedAt = new Date().toISOString();
  saveApplications();
  renderRecords();
  renderDashboard();
  showToast("任务分工已保存");
}

function applicationToCsvRows(app) {
  return [
    app.applicationNo,
    formatDateTime(app.applicationTime),
    app.status,
    app.applicant?.name,
    app.applicant?.department,
    app.applicant?.employeeId,
    app.applicant?.position,
    app.applicant?.phone,
    app.applicant?.email,
    app.demand?.topic,
    app.demand?.visitorCompany,
    app.demand?.visitorProfile,
    app.demand?.hostLeader,
    app.demand?.businessOwner,
    app.demand?.ourCount,
    app.demand?.visitorCount,
    formatDateTime(app.demand?.startTime),
    formatDateTime(app.demand?.endTime),
    app.demand?.workplace,
    app.demand?.scene,
    app.demand?.receptionType,
    app.demand?.adminOwner,
    app.services?.meetingRoom,
    app.services?.roomBooked ? "是" : "否",
    app.services?.welcomeScreen,
    teaBreakText(app.services?.teaBreak),
    mealStandardText(app.services?.mealStandard),
    app.services?.mealCount,
    app.services?.mealNote,
    app.services?.carArrangement,
    app.services?.carPlate,
    app.services?.hotelArrangement,
    app.services?.giftNeed,
    app.services?.otherNeeds,
    app.feedback?.satisfactionScore || "",
    app.feedback?.actualCost || ""
  ];
}

function exportApplicationsCsv() {
  const header = ["申请编号", "申请时间", "状态", "申请人姓名", "申请人部门", "申请人工号", "申请人岗位", "申请人手机", "申请人邮箱", "会议主题", "来访单位", "来访嘉宾简介", "我方接待主要领导", "需求部门对接人", "我方参会人数", "对方参会人数", "接待开始时间", "接待结束时间", "接待职场", "接待场景", "接待类型", "现场行政处理人", "会议室", "会议室已预订", "欢迎屏", "茶歇", "用餐标准", "用餐人数", "用餐备注", "商务车", "外来车牌", "酒店", "礼品/物料", "其他需求", "满意度", "实际费用"];
  const rows = [header, ...state.applications.map(applicationToCsvRows)];
  const csv = "\uFEFF" + rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  downloadFile(`会务接待申请汇总-${formatDate(new Date().toISOString())}.csv`, csv, "text/csv;charset=utf-8");
}

function exportJsonBackup() {
  const payload = {
    version: "1.0.0",
    exportedAt: new Date().toISOString(),
    profile: state.profile,
    applications: state.applications
  };
  downloadFile(`会务接待数据备份-${formatDate(new Date().toISOString())}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

function importJsonBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const payload = JSON.parse(reader.result);
      const incoming = Array.isArray(payload) ? payload : payload.applications;
      if (!Array.isArray(incoming)) throw new Error("JSON 中未找到 applications 数组");
      const mode = window.confirm("点击“确定”将合并导入，重复申请编号会更新；点击“取消”将覆盖本地数据。") ? "merge" : "replace";
      if (mode === "replace") {
        state.applications = incoming;
      } else {
        const map = new Map(state.applications.map((item) => [item.applicationNo, item]));
        incoming.forEach((item) => map.set(item.applicationNo, item));
        state.applications = Array.from(map.values()).sort((a, b) => new Date(b.applicationTime) - new Date(a.applicationTime));
      }
      if (payload.profile && window.confirm("是否同时导入备份中的申请人信息？")) {
        state.profile = { ...DEFAULT_PROFILE, ...payload.profile };
        saveProfile();
        renderProfileFields();
      }
      saveApplications();
      renderRecords();
      renderFeedbackSelect();
      renderFeedbackList();
      renderDashboard();
      showToast("JSON 数据已导入");
    } catch (error) {
      showToast(`导入失败：${error.message}`);
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file, "utf-8");
}

function exportTasksCsv(app) {
  const header = ["申请编号", "会议主题", "接待等级", "任务", "任务说明", "负责人", "计划完成日期", "状态", "备注"];
  const rows = [header, ...(app.tasks || []).map((task) => [
    app.applicationNo,
    app.demand?.topic,
    app.demand?.receptionType,
    task.title,
    task.description,
    task.owner,
    task.dueDate,
    task.status,
    task.note
  ])];
  const csv = "\uFEFF" + rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  downloadFile(`任务分工单-${app.applicationNo}.csv`, csv, "text/csv;charset=utf-8");
}

function printRecord(app) {
  const html = `
    <!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${escapeHtml(app.applicationNo)} 会务接待详情</title>
    <style>body{font-family:Arial,"Microsoft YaHei",sans-serif;padding:24px;color:#172033;}h1{font-size:24px;}table{width:100%;border-collapse:collapse;margin:14px 0;}td,th{border:1px solid #d9e2ef;padding:9px;vertical-align:top;text-align:left;}th{background:#f1f5f9;} .muted{color:#667085;}</style></head><body>
    <h1>会务接待详情与任务分工单</h1>
    <p class="muted">申请编号：${escapeHtml(app.applicationNo)}　申请时间：${formatDateTime(app.applicationTime)}</p>
    <table><tbody>
      <tr><th>会议主题</th><td>${escapeHtml(app.demand?.topic || "")}</td><th>接待等级</th><td>${escapeHtml(app.demand?.receptionType || "")}</td></tr>
      <tr><th>来访单位</th><td>${escapeHtml(app.demand?.visitorCompany || "")}</td><th>来访嘉宾</th><td>${escapeHtml(app.demand?.visitorProfile || "")}</td></tr>
      <tr><th>接待时间</th><td>${formatDateTime(app.demand?.startTime)} 至 ${formatDateTime(app.demand?.endTime)}</td><th>接待职场</th><td>${escapeHtml(app.demand?.workplace || "")}</td></tr>
      <tr><th>我方领导</th><td>${escapeHtml(app.demand?.hostLeader || "")}</td><th>参会人数</th><td>我方 ${app.demand?.ourCount || 0} 人，对方 ${app.demand?.visitorCount || 0} 人</td></tr>
      <tr><th>茶歇</th><td>${escapeHtml(teaBreakText(app.services?.teaBreak) || "无")}</td><th>用餐</th><td>${escapeHtml(mealStandardText(app.services?.mealStandard))}</td></tr>
      <tr><th>欢迎屏</th><td colspan="3">${escapeHtml(app.services?.welcomeScreen || "无")}</td></tr>
    </tbody></table>
    <h2>任务分工</h2>
    <table><thead><tr><th>任务</th><th>说明</th><th>负责人</th><th>计划完成</th><th>状态</th><th>备注</th></tr></thead><tbody>
      ${(app.tasks || []).map((task) => `<tr><td>${escapeHtml(task.title)}</td><td>${escapeHtml(task.description)}</td><td>${escapeHtml(task.owner || "")}</td><td>${escapeHtml(task.dueDate || "")}</td><td>${escapeHtml(task.status || "")}</td><td>${escapeHtml(task.note || "")}</td></tr>`).join("")}
    </tbody></table>
    </body></html>`;
  const win = window.open("", "_blank");
  win.document.write(html);
  win.document.close();
  win.focus();
  win.print();
}

function applyScenario(id) {
  const scene = SCENARIOS.find((item) => item.id === id);
  if (!scene) return;
  $("#scene").value = scene.name;
  $("#receptionType").value = scene.recommended;
  if (!$("#topic").value) $("#topic").value = scene.name;
  updateLevelHelper();
  switchTab("submission");
  showToast(`已套用场景：${scene.name}`);
}

function renderFeedbackSelect() {
  const select = $("#feedbackApplicationId");
  if (!select) return;
  const selected = select.value;
  select.innerHTML = state.applications.length
    ? state.applications.map((app) => `<option value="${escapeHtml(app.id)}">${escapeHtml(app.applicationNo)} - ${escapeHtml(app.demand?.topic || "未命名")}</option>`).join("")
    : '<option value="">暂无申请记录</option>';
  if (state.applications.some((app) => app.id === selected)) select.value = selected;
  renderFeedbackSummary();
}

function renderFeedbackSummary() {
  const id = $("#feedbackApplicationId")?.value;
  const app = findApplication(id);
  const box = $("#feedbackSummary");
  if (!box) return;
  if (!app) {
    box.innerHTML = "暂无可反馈的申请。";
    return;
  }
  box.innerHTML = `
    <strong>${escapeHtml(app.demand?.topic || "-")}</strong><br>
    ${levelBadge(app.demand?.receptionType)} ${escapeHtml(app.demand?.visitorCompany || "-")}｜${formatDateTime(app.demand?.startTime)}｜${escapeHtml(app.demand?.workplace || "-")}
  `;
  const feedback = app.feedback;
  if (feedback) {
    $("#feedbackOwner").value = feedback.owner || "";
    $("#actualCost").value = feedback.actualCost || "";
    $("#satisfactionScore").value = String(feedback.satisfactionScore || 5);
    $("#feedbackHighlights").value = feedback.highlights || "";
    $("#feedbackIssues").value = feedback.issues || "";
    $("#feedbackImprovements").value = feedback.improvements || "";
    $("#feedbackFiles").value = feedback.files || "";
  } else {
    $("#feedbackOwner").value = app.demand?.adminOwner || "";
    $("#actualCost").value = "";
    $("#satisfactionScore").value = "5";
    $("#feedbackHighlights").value = "";
    $("#feedbackIssues").value = "";
    $("#feedbackImprovements").value = "";
    $("#feedbackFiles").value = "";
  }
}

function submitFeedback(event) {
  event.preventDefault();
  const id = $("#feedbackApplicationId").value;
  const app = findApplication(id);
  if (!app) {
    showToast("请选择关联接待申请");
    return;
  }
  app.feedback = {
    owner: $("#feedbackOwner").value.trim(),
    actualCost: Number($("#actualCost").value || 0),
    satisfactionScore: Number($("#satisfactionScore").value || 5),
    highlights: $("#feedbackHighlights").value.trim(),
    issues: $("#feedbackIssues").value.trim(),
    improvements: $("#feedbackImprovements").value.trim(),
    files: $("#feedbackFiles").value.trim(),
    updatedAt: new Date().toISOString()
  };
  app.status = "已完成";
  app.updatedAt = new Date().toISOString();
  saveApplications();
  renderFeedbackList();
  renderRecords();
  renderDashboard();
  showToast("反馈已保存");
}

function renderFeedbackList() {
  const container = $("#feedbackList");
  const feedbackApps = state.applications.filter((app) => app.feedback).sort((a, b) => new Date(b.feedback.updatedAt) - new Date(a.feedback.updatedAt));
  if (!feedbackApps.length) {
    container.innerHTML = '<div class="empty-state">暂无反馈记录。接待结束后可在左侧填写复盘。</div>';
    return;
  }
  container.innerHTML = feedbackApps.map((app) => `
    <article class="feedback-item">
      <h4>${escapeHtml(app.demand?.topic || "-")} <span class="badge">${app.feedback.satisfactionScore} 分</span></h4>
      <p><strong>申请编号：</strong>${escapeHtml(app.applicationNo)}　<strong>负责人：</strong>${escapeHtml(app.feedback.owner || "-")}　<strong>实际费用：</strong>${app.feedback.actualCost || 0} 元</p>
      <p><strong>亮点：</strong>${escapeHtml(app.feedback.highlights || "-")}</p>
      <p><strong>问题：</strong>${escapeHtml(app.feedback.issues || "-")}</p>
      <p><strong>改进：</strong>${escapeHtml(app.feedback.improvements || "-")}</p>
    </article>
  `).join("");
}

function exportFeedbackCsv() {
  const header = ["申请编号", "会议主题", "接待等级", "接待时间", "负责人", "满意度", "实际费用", "亮点", "问题", "改进建议", "资料链接", "反馈时间"];
  const rows = [header, ...state.applications.filter((app) => app.feedback).map((app) => [
    app.applicationNo,
    app.demand?.topic,
    app.demand?.receptionType,
    formatDateTime(app.demand?.startTime),
    app.feedback.owner,
    app.feedback.satisfactionScore,
    app.feedback.actualCost,
    app.feedback.highlights,
    app.feedback.issues,
    app.feedback.improvements,
    app.feedback.files,
    formatDateTime(app.feedback.updatedAt)
  ])];
  const csv = "\uFEFF" + rows.map((row) => row.map(escapeCsv).join(",")).join("\n");
  downloadFile(`会务接待反馈-${formatDate(new Date().toISOString())}.csv`, csv, "text/csv;charset=utf-8");
}

function getDashboardRecords() {
  const start = state.dashboardFilter.start ? new Date(`${state.dashboardFilter.start}T00:00:00`) : null;
  const end = state.dashboardFilter.end ? new Date(`${state.dashboardFilter.end}T23:59:59`) : null;
  return state.applications.filter((app) => {
    const time = new Date(app.demand?.startTime || app.applicationTime);
    if (Number.isNaN(time.getTime())) return true;
    if (start && time < start) return false;
    if (end && time > end) return false;
    return true;
  });
}

function countBy(records, getter) {
  return records.reduce((acc, item) => {
    const key = getter(item) || "未填写";
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
}

function renderDashboard() {
  const records = getDashboardRecords();
  renderKpis(records);
  renderCharts(records);
  renderDashboardRecords(records);
}

function renderKpis(records) {
  const total = records.length;
  const visitorTotal = records.reduce((sum, app) => sum + Number(app.demand?.visitorCount || 0), 0);
  const upcoming = records.filter((app) => app.demand?.startTime && new Date(app.demand.startTime) >= new Date() && !["已完成", "已归档"].includes(app.status)).length;
  const done = records.filter((app) => app.status === "已完成" || app.feedback).length;
  const feedbacks = records.filter((app) => app.feedback?.satisfactionScore);
  const avgScore = feedbacks.length ? (feedbacks.reduce((sum, app) => sum + Number(app.feedback.satisfactionScore), 0) / feedbacks.length).toFixed(1) : "-";
  const kpis = [
    ["接待申请总数", total],
    ["未来待接待", upcoming],
    ["已完成/有反馈", done],
    ["来访总人数", visitorTotal],
    ["平均满意度", avgScore]
  ];
  $("#kpiCards").innerHTML = kpis.map(([label, value]) => `<div class="kpi-card"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
}

function renderCharts(records) {
  drawBarChart("levelChart", countBy(records, (app) => app.demand?.receptionType), ["S", "A", "B"]);
  drawBarChart("sceneChart", countBy(records, (app) => app.demand?.scene));
  drawBarChart("monthChart", countBy(records, (app) => {
    const value = app.demand?.startTime || app.applicationTime;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "未填写";
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  }));
  drawBarChart("resourceChart", {
    欢迎屏: records.filter((app) => app.services?.welcomeScreen).length,
    茶歇: records.filter((app) => hasTeaBreak(app.services?.teaBreak)).length,
    用餐: records.filter((app) => app.services?.mealStandard || app.services?.mealCount).length,
    车辆: records.filter((app) => app.services?.carArrangement && app.services.carArrangement !== "否").length,
    酒店: records.filter((app) => app.services?.hotelArrangement && app.services.hotelArrangement !== "否").length,
    礼品: records.filter((app) => app.services?.giftNeed && app.services.giftNeed !== "否").length
  });
}

function drawBarChart(canvasId, data, preferredOrder = null) {
  const canvas = $(`#${canvasId}`);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(rect.width, 320);
  const height = Number(canvas.getAttribute("height")) || 240;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const entries = Object.entries(data || {});
  const ordered = preferredOrder
    ? preferredOrder.map((key) => [key, data[key] || 0])
    : entries.sort((a, b) => b[1] - a[1]).slice(0, 8);
  const labels = ordered.map(([key]) => key);
  const values = ordered.map(([, value]) => value);
  const max = Math.max(...values, 1);
  const padding = { top: 18, right: 18, bottom: 54, left: 42 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  ctx.strokeStyle = "#d9e2ef";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, padding.top + chartHeight);
  ctx.lineTo(padding.left + chartWidth, padding.top + chartHeight);
  ctx.stroke();

  if (!labels.length) {
    ctx.fillStyle = "#667085";
    ctx.textAlign = "center";
    ctx.font = "14px sans-serif";
    ctx.fillText("暂无数据", width / 2, height / 2);
    return;
  }

  const gap = 14;
  const barWidth = Math.max(18, (chartWidth - gap * (labels.length + 1)) / labels.length);
  labels.forEach((label, index) => {
    const value = values[index];
    const barHeight = value / max * (chartHeight - 18);
    const x = padding.left + gap + index * (barWidth + gap);
    const y = padding.top + chartHeight - barHeight;
    const gradient = ctx.createLinearGradient(0, y, 0, padding.top + chartHeight);
    gradient.addColorStop(0, "#1769e0");
    gradient.addColorStop(1, "#8fc2ff");
    ctx.fillStyle = gradient;
    roundRect(ctx, x, y, barWidth, barHeight, 8);
    ctx.fill();
    ctx.fillStyle = "#172033";
    ctx.textAlign = "center";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(value, x + barWidth / 2, y - 7);
    ctx.fillStyle = "#667085";
    ctx.font = "12px sans-serif";
    wrapCanvasText(ctx, label, x + barWidth / 2, padding.top + chartHeight + 18, Math.max(barWidth + gap, 60), 15);
  });
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const chars = String(text).split("");
  let line = "";
  let lineCount = 0;
  chars.forEach((char, index) => {
    const test = line + char;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = char;
      lineCount += 1;
    } else {
      line = test;
    }
    if (index === chars.length - 1 && lineCount < 2) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
    }
  });
}

function renderDashboardRecords(records) {
  const container = $("#dashboardRecords");
  const sorted = [...records].sort((a, b) => new Date(b.demand?.startTime || b.applicationTime) - new Date(a.demand?.startTime || a.applicationTime)).slice(0, 12);
  if (!sorted.length) {
    container.innerHTML = '<div class="empty-state">暂无历史接待数据。</div>';
    return;
  }
  container.innerHTML = sorted.map((app) => `
    <article class="dashboard-record">
      <div>
        <h4>${escapeHtml(app.demand?.topic || "-")} ${levelBadge(app.demand?.receptionType)}</h4>
        <p class="muted">${escapeHtml(app.applicationNo)}｜${escapeHtml(app.demand?.visitorCompany || "-")}｜${formatDateTime(app.demand?.startTime)}｜${escapeHtml(app.demand?.workplace || "-")}</p>
        <p>${escapeHtml((app.feedback?.highlights || app.services?.otherNeeds || app.demand?.visitorProfile || "").slice(0, 140))}</p>
      </div>
      <div>${statusBadge(app.status)}</div>
    </article>
  `).join("");
}

function seedDemoData() {
  if (state.applications.length && !window.confirm("当前已有数据，是否继续追加 5 条示例数据？")) return;
  const now = new Date();
  const names = ["客户产品体验交流", "供应商项目评审", "政府园区调研接待", "合作伙伴战略沟通", "部门研讨会接待"];
  const levels = ["A", "B", "S", "A", "B"];
  const scenes = ["客户来访交流", "供应商接待", "政府/园区单位沟通", "合作伙伴来访", "参观交流/日常来访"];
  const samples = names.map((name, index) => {
    const start = new Date(now);
    start.setDate(now.getDate() + index * 4 - 8);
    start.setHours(10 + index, 0, 0, 0);
    const end = new Date(start);
    end.setHours(start.getHours() + 2);
    const base = {
      id: crypto.randomUUID?.() || `${Date.now()}-${index}`,
      applicationNo: generateApplicationNo(),
      applicationTime: new Date(start.getTime() - 5 * 86400000).toISOString(),
      updatedAt: new Date().toISOString(),
      status: index < 2 ? "已完成" : index === 2 ? "处理中" : "待分工",
      applicant: { ...state.profile, name: state.profile.name || "示例申请人", department: state.profile.department || "行政部" },
      demand: {
        topic: name,
        visitorCompany: ["XX 客户公司", "XX 供应商", "XX 园区单位", "XX 合作伙伴", "内部/外部来宾"][index],
        visitorProfile: "示例数据，用于看板演示。正式使用前可清空。",
        hostLeader: index === 2 ? "公司高层" : "部门负责人",
        businessOwner: "业务对接人",
        ourCount: [8, 5, 12, 10, 4][index],
        visitorCount: [6, 4, 8, 7, 3][index],
        startTime: toDatetimeLocal(start),
        endTime: toDatetimeLocal(end),
        workplace: ["公司总部", "研发中心", "展厅/体验中心", "公司总部", "制造中心"][index],
        scene: scenes[index],
        receptionType: levels[index],
        adminOwner: "会务专员"
      },
      services: {
        invitationLink: "",
        meetingRoom: `会议室 ${index + 1}`,
        roomBooked: index !== 3,
        welcomeScreen: index === 1 ? "" : `热烈欢迎来宾莅临交流`,
        teaBreak: {
          singleFruit: { checked: index % 2 === 0, qty: 6 },
          doubleFruit: { checked: false, qty: 0 },
          fourFruit: { checked: index === 2, qty: 2 },
          starbucks: { checked: index === 0, qty: 8, note: "拿铁，热" },
          water: { checked: true, qty: 20 }
        },
        mealStandard: ["80", "", "100", "300", "50"][index],
        mealCount: [14, 0, 20, 17, 7][index],
        mealNote: "",
        carArrangement: index === 2 ? "是" : "否",
        carPlate: "",
        hotelArrangement: index === 2 ? "待确认" : "否",
        giftNeed: ["待确认", "否", "是", "是", "否"][index],
        otherNeeds: "示例复盘标签：可复用会议室布置和接待动线。"
      },
      tasks: [],
      feedback: index < 2 ? {
        owner: "会务专员",
        actualCost: [1280, 260][index],
        satisfactionScore: [5, 4][index],
        highlights: "流程顺畅，会议室准备充分。",
        issues: index === 1 ? "签到指引可再提前明确。" : "",
        improvements: "后续提前一天同步最终议程。",
        files: "",
        updatedAt: new Date().toISOString()
      } : null
    };
    base.tasks = buildGeneratedTasks(base);
    return base;
  });
  state.applications = [...samples, ...state.applications];
  saveApplications();
  renderRecords();
  renderFeedbackSelect();
  renderFeedbackList();
  renderDashboard();
  showToast("已生成示例数据");
}

function clearData() {
  if (!window.confirm("确认清空当前浏览器的全部接待申请与反馈数据？申请人信息不会清空。")) return;
  state.applications = [];
  saveApplications();
  renderRecords();
  renderFeedbackSelect();
  renderFeedbackList();
  renderDashboard();
  showToast("本地申请数据已清空");
}

function applyDashboardFilter() {
  state.dashboardFilter.start = $("#dashboardStart").value;
  state.dashboardFilter.end = $("#dashboardEnd").value;
  renderDashboard();
}

function resetDashboardFilter() {
  state.dashboardFilter = { start: "", end: "" };
  $("#dashboardStart").value = "";
  $("#dashboardEnd").value = "";
  renderDashboard();
}

function bindEvents() {
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => switchTab(tab.dataset.tab)));
  $("#roleSelect").value = state.role;
  $("#roleSelect").addEventListener("change", (event) => {
    state.role = event.target.value;
    localStorage.setItem(STORAGE_KEYS.role, state.role);
    showToast("当前角色已切换");
  });
  $("#openProfileBtn").addEventListener("click", openProfileDialog);
  $("#saveProfileBtn").addEventListener("click", saveProfileFromDialog);
  $("#meetingForm").addEventListener("submit", submitApplication);
  $("#newApplicationBtn").addEventListener("click", resetForm);
  $("#receptionType").addEventListener("change", updateLevelHelper);
  ["#topic", "#hostLeader", "#visitorProfile", "#scene", "#ourCount", "#visitorCount", "#startTime", "#endTime", "#meetingRoom", "#welcomeScreen", "#mealStandard", "#mealCount", "#carArrangement", "#hotelArrangement", "#giftNeed", "#otherNeeds"].forEach((selector) => {
    $(selector).addEventListener("input", renderTaskPreview);
    $(selector).addEventListener("change", renderTaskPreview);
  });
  ["#teaSingleFruit", "#teaDoubleFruit", "#teaFourFruit", "#teaStarbucks", "#teaWater", "#roomBooked"].forEach((selector) => {
    $(selector).addEventListener("change", renderTaskPreview);
  });
  ["#teaSingleFruitQty", "#teaDoubleFruitQty", "#teaFourFruitQty", "#teaStarbucksQty", "#teaStarbucksNote", "#teaWaterQty"].forEach((selector) => {
    $(selector).addEventListener("input", renderTaskPreview);
  });
  $("#recordsTableBody").addEventListener("click", handleRecordAction);
  ["#recordSearch", "#recordTypeFilter", "#recordStatusFilter"].forEach((selector) => {
    $(selector).addEventListener("input", renderRecords);
    $(selector).addEventListener("change", renderRecords);
  });
  $("#exportCsvBtn").addEventListener("click", exportApplicationsCsv);
  $("#exportJsonBtn").addEventListener("click", exportJsonBackup);
  $("#importJsonInput").addEventListener("change", importJsonBackup);
  $("#scenarioCards").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-apply-scenario]");
    if (button) applyScenario(button.dataset.applyScenario);
  });
  $("#feedbackApplicationId").addEventListener("change", renderFeedbackSummary);
  $("#feedbackForm").addEventListener("submit", submitFeedback);
  $("#exportFeedbackCsvBtn").addEventListener("click", exportFeedbackCsv);
  $("#seedDemoBtn").addEventListener("click", seedDemoData);
  $("#clearDataBtn").addEventListener("click", clearData);
  $("#applyDashboardFilterBtn").addEventListener("click", applyDashboardFilter);
  $("#resetDashboardFilterBtn").addEventListener("click", resetDashboardFilter);
  $("#printStandardsBtn").addEventListener("click", () => window.print());
  $("#closeRecordDialogBtn").addEventListener("click", () => $("#recordDialog").close());
  window.addEventListener("resize", () => {
    if ($("#dashboard").classList.contains("active-view")) renderDashboard();
  });
}

function init() {
  loadState();
  renderStandards();
  renderSceneOptions();
  renderScenarios();
  renderProfileFields();
  resetForm();
  renderRecords();
  renderFeedbackSelect();
  renderFeedbackList();
  renderDashboard();
  bindEvents();
  if (!state.profile.name || !state.profile.department) {
    window.setTimeout(() => showToast("请先点击右上角维护申请人信息，后续申请会自动带出。"), 500);
  }
}

document.addEventListener("DOMContentLoaded", init);
