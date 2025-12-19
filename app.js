// 购物车功能
function getCart() {
  const cart = localStorage.getItem("cart")
  return cart ? JSON.parse(cart) : []
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
}

const products = [] // Declare the products variable here

function addToCart(productId) {
  const cart = getCart()
  const product = products.find((p) => p.id === productId)
  if (product) {
    cart.push({ id: productId, addedAt: Date.now() })
    saveCart(cart)
    updateCartCount()
    showToast("已添加到购物车")
  }
}

function updateCartCount() {
  const cart = getCart()
  const countElements = document.querySelectorAll("#cartCount")
  countElements.forEach((el) => {
    el.textContent = cart.length
  })
}

// 创建商品卡片
function createProductCard(product) {
  const badgeHTML = product.hot
    ? '<span class="product-badge">热销</span>'
    : product.isNew
      ? '<span class="product-badge new">新品</span>'
      : ""

  return `
    <div class="product-card">
      <a href="product-detail.html?id=${product.id}" class="product-image">
        ${badgeHTML}
        <img src="${product.image}" alt="${product.name}">
      </a>
      <div class="product-content">
        <a href="product-detail.html?id=${product.id}">
          <h3 class="product-name">${product.name}</h3>
        </a>
        <p class="product-desc">${product.description}</p>
        <div class="product-price">
          <span class="current-price">¥${product.price.toFixed(2)}</span>
          ${product.originalPrice ? `<span class="original-price">¥${product.originalPrice.toFixed(2)}</span>` : ""}
        </div>
        <div class="product-footer">
          <span class="product-sales">已售 ${formatSales(product.sales)}</span>
          <button class="btn-add-cart" onclick="event.preventDefault(); addToCart(${product.id})">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `
}

// 格式化销量
function formatSales(sales) {
  if (sales >= 10000) {
    return (sales / 10000).toFixed(1) + "万"
  }
  return sales.toString()
}

// 搜索功能
function handleSearch(event) {
  if (event.key === "Enter") {
    performSearch()
  }
}

function performSearch() {
  const searchTerm = document.getElementById("searchInput").value.trim()
  if (searchTerm) {
    window.location.href = `products.html?search=${encodeURIComponent(searchTerm)}`
  }
}

// 移动端菜单
function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu")
  menu.classList.toggle("active")
}

// Toast 提示
function showToast(message) {
  // 移除已存在的toast
  const existingToast = document.querySelector(".toast")
  if (existingToast) {
    existingToast.remove()
  }

  const toast = document.createElement("div")
  toast.className = "toast"
  toast.textContent = message
  document.body.appendChild(toast)

  // 触发动画
  setTimeout(() => toast.classList.add("show"), 10)

  // 3秒后隐藏
  setTimeout(() => {
    toast.classList.remove("show")
    setTimeout(() => toast.remove(), 300)
  }, 3000)
}

// 点击外部关闭移动端菜单
document.addEventListener("click", (e) => {
  const menu = document.getElementById("mobileMenu")
  const menuBtn = document.querySelector(".mobile-menu-btn")

  if (menu && menuBtn && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
    menu.classList.remove("active")
  }
})
