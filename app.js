const STORAGE_KEYS = {
  products: "shoppro.products",
  orders: "shoppro.orders",
  session: "shoppro.session",
  searchLogs: "shoppro.searchLogs",
};

const DEV_ADMIN = {
  loginId: "admin",
  password: "shoppro123",
  name: "관리자",
};

const initialProducts = [
  {
    id: "P001",
    name: "파스텔 젤펜 세트",
    category: "펜/필기구",
    price: 8900,
    stock: 35,
    status: "판매중",
    sold: 128,
    createdAt: "2026-05-03",
  },
  {
    id: "P002",
    name: "모눈 노트 A5",
    category: "노트/다이어리",
    price: 5200,
    stock: 18,
    status: "판매중",
    sold: 96,
    createdAt: "2026-05-05",
  },
  {
    id: "P003",
    name: "데일리 스티커 팩",
    category: "스티커/테이프",
    price: 4300,
    stock: 8,
    status: "판매중",
    sold: 145,
    createdAt: "2026-05-07",
  },
  {
    id: "P004",
    name: "마스킹테이프 3종 세트",
    category: "스티커/테이프",
    price: 7600,
    stock: 0,
    status: "일시품절",
    sold: 74,
    createdAt: "2026-05-09",
  },
  {
    id: "P005",
    name: "투명 펜 파우치",
    category: "파우치/소품",
    price: 11800,
    stock: 27,
    status: "판매중",
    sold: 62,
    createdAt: "2026-05-11",
  },
  {
    id: "P006",
    name: "체크리스트 메모패드",
    category: "노트/다이어리",
    price: 3900,
    stock: 14,
    status: "판매중",
    sold: 88,
    createdAt: "2026-05-14",
  },
  {
    id: "P007",
    name: "데스크 미니 트레이",
    category: "파우치/소품",
    price: 13200,
    stock: 22,
    status: "판매중",
    sold: 41,
    createdAt: "2026-05-17",
  },
  {
    id: "P008",
    name: "스프링 다이어리 2026",
    category: "노트/다이어리",
    price: 16800,
    stock: 6,
    status: "판매중지",
    sold: 53,
    createdAt: "2026-05-19",
  },
];

const initialOrders = [
  {
    id: "O20260523001",
    customerName: "김민지",
    items: "데일리 스티커 팩 외 1개",
    productIds: ["P003", "P006"],
    totalPrice: 17200,
    status: "상품 준비중",
    orderedAt: "2026-05-23",
  },
  {
    id: "O20260523002",
    customerName: "이도윤",
    items: "파스텔 젤펜 세트",
    productIds: ["P001"],
    totalPrice: 8900,
    status: "결제 완료",
    orderedAt: "2026-05-23",
  },
  {
    id: "O20260523003",
    customerName: "박서연",
    items: "투명 펜 파우치 외 2개",
    productIds: ["P005", "P002", "P003"],
    totalPrice: 28300,
    status: "배송중",
    orderedAt: "2026-05-23",
  },
  {
    id: "O20260522009",
    customerName: "최하준",
    items: "모눈 노트 A5",
    productIds: ["P002"],
    totalPrice: 10400,
    status: "배송 완료",
    orderedAt: "2026-05-22",
  },
  {
    id: "O20260522008",
    customerName: "정아린",
    items: "체크리스트 메모패드 외 1개",
    productIds: ["P006", "P001"],
    totalPrice: 9100,
    status: "상품 준비중",
    orderedAt: "2026-05-22",
  },
  {
    id: "O20260521004",
    customerName: "한지우",
    items: "스프링 다이어리 2026",
    productIds: ["P008"],
    totalPrice: 16800,
    status: "주문 취소",
    orderedAt: "2026-05-21",
  },
];

let products = loadStoredData(STORAGE_KEYS.products, initialProducts);
let orders = loadStoredData(STORAGE_KEYS.orders, initialOrders);

const productCategories = ["노트/다이어리", "펜/필기구", "스티커/테이프", "파우치/소품"];
const orderStatuses = ["결제 완료", "상품 준비중", "배송중", "배송 완료", "주문 취소"];

const pageTitles = {
  dashboard: "대시보드",
  products: "상품 관리",
  orders: "주문 관리",
  inventory: "재고 관리",
  sales: "매출 통계",
  search: "검색 분석",
};

const currencyFormatter = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("ko-KR");

const $ = (selector) => document.querySelector(selector);

function loadStoredData(key, fallback) {
  const storedValue = localStorage.getItem(key);
  if (!storedValue) return [...fallback];

  try {
    return JSON.parse(storedValue);
  } catch {
    localStorage.removeItem(key);
    return [...fallback];
  }
}

function saveStoredData() {
  localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
}

function getSearchLogs() {
  return loadStoredData(STORAGE_KEYS.searchLogs, []);
}

function saveSearchLogs(logs) {
  localStorage.setItem(STORAGE_KEYS.searchLogs, JSON.stringify(logs.slice(-80)));
}

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function getBadgeClass(status) {
  if (["판매중", "배송 완료", "정상"].includes(status)) return "green";
  if (["결제 완료", "배송중"].includes(status)) return "blue";
  if (["일시품절", "주문 취소", "품절"].includes(status)) return "coral";
  return "yellow";
}

function createBadge(status) {
  return `<span class="badge ${getBadgeClass(status)}">${status}</span>`;
}

function getStockStatus(stock) {
  if (stock === 0) return "품절";
  if (stock < 20) return "주의";
  return "정상";
}

function getTodayString() {
  return "2026-05-23";
}

function getActiveSalesOrders() {
  return orders.filter((order) => order.status !== "주문 취소");
}

function generateProductId() {
  const lastNumber = products.reduce((max, product) => {
    const numericId = Number(product.id.replace("P", ""));
    return Math.max(max, numericId);
  }, 0);

  return `P${String(lastNumber + 1).padStart(3, "0")}`;
}

function renderDashboard() {
  const today = getTodayString();
  const todayOrders = orders.filter((order) => order.orderedAt === today);
  const todaySales = todayOrders
    .filter((order) => order.status !== "주문 취소")
    .reduce((sum, order) => sum + order.totalPrice, 0);
  const lowStockCount = products.filter((product) => product.stock < 20).length;
  const paidOrders = orders.filter((order) => order.status === "결제 완료").length;

  const metrics = [
    ["오늘 매출", formatCurrency(todaySales), "전일 대비 +12.4%"],
    ["오늘 주문", `${todayOrders.length}건`, "처리 대기 주문 포함"],
    ["신규 주문", `${paidOrders}건`, "결제 완료 기준"],
    ["재고 알림", `${lowStockCount}개`, "20개 미만 상품"],
  ];

  $("#metricsGrid").innerHTML = metrics
    .map(
      ([label, value, hint]) => `
        <article class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${hint}</small>
        </article>
      `,
    )
    .join("");

  $("#recentOrdersBody").innerHTML = orders
    .slice(0, 5)
    .map(
      (order) => `
        <tr>
          <td>${order.id}</td>
          <td>${order.customerName}</td>
          <td>${order.items}</td>
          <td>${formatCurrency(order.totalPrice)}</td>
          <td>${createBadge(order.status)}</td>
        </tr>
      `,
    )
    .join("");

  $("#popularProducts").innerHTML = [...products]
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4)
    .map(
      (product, index) => `
        <div class="rank-item">
          <span class="rank-number">${index + 1}</span>
          <div>
            <div class="item-title">${product.name}</div>
            <div class="item-sub">${product.category}</div>
          </div>
          <strong>${numberFormatter.format(product.sold)}개</strong>
        </div>
      `,
    )
    .join("");

  $("#stockAlerts").innerHTML =
    products
      .filter((product) => product.stock < 20)
      .sort((a, b) => a.stock - b.stock)
      .map(
        (product) => `
          <div class="stock-item">
            <span class="rank-number">${product.stock}</span>
            <div>
              <div class="item-title">${product.name}</div>
              <div class="item-sub">${product.category}</div>
            </div>
            ${createBadge(getStockStatus(product.stock))}
          </div>
        `,
      )
      .join("") || `<p class="empty-row">재고 부족 상품이 없습니다.</p>`;
}

function renderCategoryOptions() {
  const categories = ["all", ...productCategories];

  $("#categoryFilter").innerHTML = categories
    .map((category) => {
      const label = category === "all" ? "전체" : category;
      return `<option value="${category}">${label}</option>`;
    })
    .join("");

  $("#productCategory").innerHTML = productCategories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function getFilteredProducts() {
  const keyword = $("#productSearch").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const status = $("#productStatusFilter").value;

  return products.filter((product) => {
    const matchesKeyword =
      product.name.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword);
    const matchesCategory = category === "all" || product.category === category;
    const matchesStatus = status === "all" || product.status === status;

    return matchesKeyword && matchesCategory && matchesStatus;
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();

  $("#productCount").textContent = `${filteredProducts.length}개`;
  $("#productsBody").innerHTML =
    filteredProducts
      .map(
        (product) => `
          <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${numberFormatter.format(product.stock)}개</td>
            <td>${createBadge(product.status)}</td>
            <td>
              <button class="text-action" type="button" data-edit-product="${product.id}">수정</button>
            </td>
          </tr>
        `,
      )
      .join("") || `<tr><td class="empty-row" colspan="7">검색 결과가 없습니다.</td></tr>`;
}

function renderOrders() {
  const keyword = $("#orderSearch").value.trim().toLowerCase();
  const status = $("#orderStatusFilter").value;

  const filteredOrders = orders.filter((order) => {
    const matchesKeyword =
      order.id.toLowerCase().includes(keyword) ||
      order.customerName.toLowerCase().includes(keyword) ||
      order.items.toLowerCase().includes(keyword);
    const matchesStatus = status === "all" || order.status === status;

    return matchesKeyword && matchesStatus;
  });

  $("#orderCount").textContent = `${filteredOrders.length}건`;
  $("#ordersBody").innerHTML =
    filteredOrders
      .map(
        (order) => `
          <tr>
            <td>${order.id}</td>
            <td>${order.customerName}</td>
            <td>${order.items}</td>
            <td>${formatCurrency(order.totalPrice)}</td>
            <td>${order.orderedAt}</td>
            <td>${createBadge(order.status)}</td>
            <td>
              <select class="inline-select" data-order-status="${order.id}">
                ${orderStatuses
                  .map(
                    (orderStatus) =>
                      `<option value="${orderStatus}" ${
                        orderStatus === order.status ? "selected" : ""
                      }>${orderStatus}</option>`,
                  )
                  .join("")}
              </select>
            </td>
          </tr>
        `,
      )
      .join("") || `<tr><td class="empty-row" colspan="7">검색 결과가 없습니다.</td></tr>`;
}

function renderInventory() {
  const soldOutCount = products.filter((product) => product.stock === 0).length;
  const warningCount = products.filter((product) => product.stock > 0 && product.stock < 20).length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

  const metrics = [
    ["전체 재고", `${numberFormatter.format(totalStock)}개`, "등록 상품 총합"],
    ["주의 상품", `${warningCount}개`, "1개 이상 19개 이하"],
    ["품절 상품", `${soldOutCount}개`, "입고 필요"],
  ];

  $("#inventoryMetrics").innerHTML = metrics
    .map(
      ([label, value, hint]) => `
        <article class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${hint}</small>
        </article>
      `,
    )
    .join("");

  $("#inventoryBody").innerHTML = [...products]
    .sort((a, b) => a.stock - b.stock)
    .map((product) => {
      const stockStatus = getStockStatus(product.stock);
      const neededQuantity = Math.max(0, 20 - product.stock);

      return `
        <tr>
          <td>${product.id}</td>
          <td>${product.name}</td>
          <td>${product.category}</td>
          <td>${numberFormatter.format(product.stock)}개</td>
          <td>${createBadge(stockStatus)}</td>
          <td>${neededQuantity > 0 ? `${neededQuantity}개` : "-"}</td>
          <td>
            <input class="mini-input" type="number" min="0" value="${product.stock}" data-stock-input="${
              product.id
            }" />
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderSalesStats() {
  const activeOrders = getActiveSalesOrders();
  const totalSales = activeOrders.reduce((sum, order) => sum + order.totalPrice, 0);
  const averageOrderPrice = activeOrders.length ? Math.round(totalSales / activeOrders.length) : 0;
  const topProduct = [...products].sort((a, b) => b.sold - a.sold)[0];

  const metrics = [
    ["누적 매출", formatCurrency(totalSales), "취소 주문 제외"],
    ["평균 주문 금액", formatCurrency(averageOrderPrice), "결제 완료 주문 기준"],
    ["판매 1위", topProduct?.name ?? "-", `${numberFormatter.format(topProduct?.sold ?? 0)}개 판매`],
  ];

  $("#salesMetrics").innerHTML = metrics
    .map(
      ([label, value, hint]) => `
        <article class="metric-card">
          <span>${label}</span>
          <strong>${value}</strong>
          <small>${hint}</small>
        </article>
      `,
    )
    .join("");

  const categoryTotals = productCategories.map((category) => {
    const total = activeOrders.reduce((sum, order) => {
      const matchedIds = order.productIds.filter((productId) => {
        const product = products.find((item) => item.id === productId);
        return product?.category === category;
      });

      if (!matchedIds.length) return sum;
      return sum + order.totalPrice * (matchedIds.length / order.productIds.length);
    }, 0);

    return { label: category, value: Math.round(total) };
  });

  const maxCategorySales = Math.max(...categoryTotals.map((item) => item.value), 1);

  $("#categorySales").innerHTML = categoryTotals
    .sort((a, b) => b.value - a.value)
    .map((item) => createBarRow(item.label, formatCurrency(item.value), item.value / maxCategorySales))
    .join("");

  const statusTotals = orderStatuses.map((status) => ({
    label: status,
    value: orders.filter((order) => order.status === status).length,
  }));
  const maxStatusCount = Math.max(...statusTotals.map((item) => item.value), 1);

  $("#orderStatusStats").innerHTML = statusTotals
    .map((item) => createBarRow(item.label, `${item.value}건`, item.value / maxStatusCount))
    .join("");
}

function createBarRow(label, value, ratio) {
  return `
    <div class="bar-row">
      <div class="bar-row-head">
        <strong>${label}</strong>
        <span>${value}</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width: ${Math.max(4, Math.round(ratio * 100))}%"></div>
      </div>
    </div>
  `;
}

function buildSearchDocuments() {
  const productDocuments = products.map((product) => ({
    type: "products",
    id: product.id,
    title: product.name,
    subtitle: `${product.category} · ${formatCurrency(product.price)} · 재고 ${product.stock}개`,
    status: product.status,
    text: [product.id, product.name, product.category, product.status].join(" "),
  }));

  const orderDocuments = orders.map((order) => ({
    type: "orders",
    id: order.id,
    title: order.id,
    subtitle: `${order.customerName} · ${order.items} · ${formatCurrency(order.totalPrice)}`,
    status: order.status,
    text: [order.id, order.customerName, order.items, order.status, order.orderedAt].join(" "),
  }));

  return [...productDocuments, ...orderDocuments];
}

function getSearchScore(documentText, keyword) {
  const normalizedText = documentText.toLowerCase();
  const normalizedKeyword = keyword.toLowerCase();

  if (!normalizedKeyword) return 0;
  if (normalizedText === normalizedKeyword) return 100;
  if (normalizedText.startsWith(normalizedKeyword)) return 80;
  if (normalizedText.includes(normalizedKeyword)) return 50;

  const keywordParts = normalizedKeyword.split(/\s+/).filter(Boolean);
  return keywordParts.reduce((score, part) => score + (normalizedText.includes(part) ? 12 : 0), 0);
}

function getSearchResults(keyword, searchType) {
  const trimmedKeyword = keyword.trim();
  const documents = buildSearchDocuments().filter(
    (document) => searchType === "all" || document.type === searchType,
  );

  if (!trimmedKeyword) return documents.slice(0, 8).map((document) => ({ ...document, score: 0 }));

  return documents
    .map((document) => ({
      ...document,
      score: getSearchScore(document.text, trimmedKeyword),
    }))
    .filter((document) => document.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);
}

function getSearchSuggestions(keyword) {
  const trimmedKeyword = keyword.trim().toLowerCase();
  const terms = [
    ...products.flatMap((product) => [product.name, product.category, product.status]),
    ...orders.flatMap((order) => [order.id, order.customerName, order.status]),
  ];

  return [...new Set(terms)]
    .filter((term) => !trimmedKeyword || term.toLowerCase().includes(trimmedKeyword))
    .slice(0, 10);
}

function logSearchTerm(keyword, searchType) {
  const term = keyword.trim();
  if (!term) return;

  const logs = getSearchLogs();
  logs.push({
    term,
    searchType,
    searchedAt: new Date().toISOString(),
  });
  saveSearchLogs(logs);
}

function renderSearchView(shouldLog = false) {
  const keyword = $("#globalSearch").value;
  const searchType = $("#searchTypeFilter").value;

  if (shouldLog) {
    logSearchTerm(keyword, searchType);
  }

  const results = getSearchResults(keyword, searchType);
  $("#searchResultCount").textContent = `${results.length}건`;
  $("#searchResults").innerHTML =
    results
      .map(
        (result) => `
          <article class="search-card">
            <div class="search-card-head">
              <h3>${result.title}</h3>
              ${createBadge(result.type === "products" ? "상품" : "주문")}
            </div>
            <div class="search-meta">${result.subtitle}</div>
            <div>
              ${createBadge(result.status)}
              <span class="search-meta">검색 점수 ${result.score}</span>
            </div>
          </article>
        `,
      )
      .join("") || `<p class="empty-row">검색 결과가 없습니다.</p>`;

  renderSearchSuggestions(keyword);
  renderPopularSearchTerms();
}

function renderSearchSuggestions(keyword = "") {
  const suggestions = getSearchSuggestions(keyword);
  $("#searchSuggestions").innerHTML =
    suggestions
      .map(
        (suggestion) => `
          <button class="suggestion-chip" type="button" data-search-suggestion="${suggestion}">
            ${suggestion}
          </button>
        `,
      )
      .join("") || `<p class="empty-row">자동완성 후보가 없습니다.</p>`;
}

function renderPopularSearchTerms() {
  const logs = getSearchLogs();
  const counts = logs.reduce((acc, log) => {
    acc[log.term] = (acc[log.term] ?? 0) + 1;
    return acc;
  }, {});

  const popularTerms = Object.entries(counts)
    .map(([term, count]) => ({ term, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  $("#popularSearchTerms").innerHTML =
    popularTerms
      .map(
        (item, index) => `
          <div class="rank-item">
            <span class="rank-number">${index + 1}</span>
            <div>
              <div class="item-title">${item.term}</div>
              <div class="item-sub">검색어 로그</div>
            </div>
            <strong>${item.count}회</strong>
          </div>
        `,
      )
      .join("") || `<p class="empty-row">검색어 로그가 없습니다.</p>`;
}

function renderAll() {
  renderDashboard();
  renderProducts();
  renderOrders();
  renderInventory();
  renderSalesStats();
  renderSearchView();
}

function switchView(viewName) {
  document
    .querySelectorAll(".nav-item")
    .forEach((button) => button.classList.toggle("is-active", button.dataset.view === viewName));

  document
    .querySelectorAll(".view")
    .forEach((view) => view.classList.toggle("is-active", view.id === `${viewName}View`));

  $("#pageTitle").textContent = pageTitles[viewName];
}

function openProductModal(productId) {
  const product = products.find((item) => item.id === productId);

  $("#productModalTitle").textContent = product ? "상품 수정" : "상품 등록";
  $("#productId").value = product?.id ?? "";
  $("#productName").value = product?.name ?? "";
  $("#productCategory").value = product?.category ?? productCategories[0];
  $("#productPrice").value = product?.price ?? "";
  $("#productStock").value = product?.stock ?? "";
  $("#productStatus").value = product?.status ?? "판매중";

  $("#productModal").showModal();
  $("#productName").focus();
}

function closeProductModal() {
  $("#productForm").reset();
  $("#productModal").close();
}

function saveProduct(event) {
  event.preventDefault();

  const id = $("#productId").value;
  const productData = {
    name: $("#productName").value.trim(),
    category: $("#productCategory").value,
    price: Number($("#productPrice").value),
    stock: Number($("#productStock").value),
    status: $("#productStatus").value,
  };

  if (id) {
    products = products.map((product) =>
      product.id === id
        ? {
            ...product,
            ...productData,
          }
        : product,
    );
  } else {
    products = [
      ...products,
      {
        id: generateProductId(),
        ...productData,
        sold: 0,
        createdAt: getTodayString(),
      },
    ];
  }

  closeProductModal();
  saveStoredData();
  renderAll();
}

function updateOrderStatus(orderId, status) {
  orders = orders.map((order) => (order.id === orderId ? { ...order, status } : order));
  saveStoredData();
  renderAll();
}

function updateProductStock(productId, stock) {
  products = products.map((product) =>
    product.id === productId
      ? {
          ...product,
          stock,
          status: stock === 0 && product.status === "판매중" ? "일시품절" : product.status,
        }
      : product,
  );
  saveStoredData();
  renderAll();
}

function showLogin() {
  document.body.classList.add("is-locked");
  $("#loginScreen").classList.add("is-active");
}

function hideLogin(adminName) {
  document.body.classList.remove("is-locked");
  $("#loginScreen").classList.remove("is-active");
  $("#adminName").textContent = adminName;
}

function restoreSession() {
  const session = localStorage.getItem(STORAGE_KEYS.session);
  if (!session) {
    showLogin();
    return;
  }

  try {
    const parsedSession = JSON.parse(session);
    hideLogin(parsedSession.name ?? DEV_ADMIN.name);
  } catch {
    localStorage.removeItem(STORAGE_KEYS.session);
    showLogin();
  }
}

function login(event) {
  event.preventDefault();

  const loginId = $("#adminId").value.trim();
  const password = $("#adminPassword").value;

  if (loginId !== DEV_ADMIN.loginId || password !== DEV_ADMIN.password) {
    $("#loginError").textContent = "아이디 또는 비밀번호를 확인해 주세요.";
    return;
  }

  localStorage.setItem(
    STORAGE_KEYS.session,
    JSON.stringify({
      loginId: DEV_ADMIN.loginId,
      name: DEV_ADMIN.name,
      loggedInAt: new Date().toISOString(),
    }),
  );

  $("#loginError").textContent = "";
  hideLogin(DEV_ADMIN.name);
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.session);
  showLogin();
}

function bindEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  $("#productSearch").addEventListener("input", renderProducts);
  $("#categoryFilter").addEventListener("change", renderProducts);
  $("#productStatusFilter").addEventListener("change", renderProducts);
  $("#orderSearch").addEventListener("input", renderOrders);
  $("#orderStatusFilter").addEventListener("change", renderOrders);
  $("#addProductButton").addEventListener("click", () => openProductModal());
  $("#closeProductModal").addEventListener("click", closeProductModal);
  $("#cancelProductModal").addEventListener("click", closeProductModal);
  $("#productForm").addEventListener("submit", saveProduct);
  $("#loginForm").addEventListener("submit", login);
  $("#logoutButton").addEventListener("click", logout);
  $("#globalSearch").addEventListener("input", () => renderSearchView());
  $("#searchTypeFilter").addEventListener("change", () => renderSearchView());
  $("#runSearchButton").addEventListener("click", () => renderSearchView(true));

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const editButton = event.target.closest("[data-edit-product]");
    if (editButton) {
      openProductModal(editButton.dataset.editProduct);
      return;
    }

    const suggestionButton = event.target.closest("[data-search-suggestion]");
    if (suggestionButton) {
      $("#globalSearch").value = suggestionButton.dataset.searchSuggestion;
      renderSearchView(true);
    }
  });

  document.addEventListener("change", (event) => {
    if (!(event.target instanceof Element)) return;

    const orderSelect = event.target.closest("[data-order-status]");
    if (orderSelect) {
      updateOrderStatus(orderSelect.dataset.orderStatus, orderSelect.value);
      return;
    }

    const stockInput = event.target.closest("[data-stock-input]");
    if (stockInput) {
      updateProductStock(stockInput.dataset.stockInput, Math.max(0, Number(stockInput.value)));
    }
  });

  $("#productModal").addEventListener("click", (event) => {
    if (event.target === $("#productModal")) {
      closeProductModal();
    }
  });
}

function init() {
  restoreSession();
  renderCategoryOptions();
  renderAll();
  bindEvents();
}

init();
