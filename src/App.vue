<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, RouterView } from 'vue-router'

const menuOpen = ref(false)
const hasScrolled = ref(false)

const navLinks = [
  { path: '/', label: '首页' },
  { path: '/services', label: '政务服务' },
  { path: '/products', label: '法曰AI大语言模型' },
  { path: '/contact', label: '律师入驻' },
  { path: '/cases', label: '全国布局' },
  { path: '/solutions', label: '普法生态' },
  { path: '/insights', label: '新闻中心' },
  { path: '/about', label: '关于我们' },
]

function toggleMenu() {
  menuOpen.value = !menuOpen.value
}

function closeMenu() {
  menuOpen.value = false
}

function updateHeaderState() {
  hasScrolled.value = window.scrollY > 0
}

onMounted(() => {
  updateHeaderState()
  window.addEventListener('scroll', updateHeaderState, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateHeaderState)
})
</script>

<template>
  <div class="app-shell">
    <div class="notice-bar">
      <div class="container notice-inner">
        <span>哈基米智擎平台全新升级，让智能能力更快落地业务现场</span>
        <RouterLink to="/services">了解更多 <span aria-hidden="true">→</span></RouterLink>
      </div>
    </div>
    <header class="site-header" :class="{ 'is-scrolled': hasScrolled }">
      <div class="header-inner">
        <RouterLink to="/" class="brand" @click="closeMenu"><span class="brand-mark">哈</span> 哈基米</RouterLink>

        <button
          class="menu-toggle"
          :class="{ 'is-open': menuOpen }"
          type="button"
          aria-label="切换导航菜单"
          :aria-expanded="menuOpen"
          @click="toggleMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav class="nav" :class="{ 'is-open': menuOpen }">
          <RouterLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="nav-link"
            exact-active-class="is-active"
            @click="closeMenu"
          >
            {{ link.label }}
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="site-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <RouterLink to="/" class="brand footer-logo"><span class="brand-mark">哈</span> 哈基米</RouterLink>
          <p>以可信技术连接企业的每一次增长。</p>
        </div>
        <div class="footer-links">
          <RouterLink to="/services">产品与服务</RouterLink>
          <RouterLink to="/about">解决方案</RouterLink>
          <RouterLink to="/contact">联系咨询</RouterLink>
        </div>
        <div class="footer-contact">
          <strong>400-800-1234</strong>
          <span>周一至周五 9:00–18:00</span>
        </div>
      </div>
      <div class="container footer-bottom">© {{ new Date().getFullYear() }} 哈基米. 保留所有权利.</div>
    </footer>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.site-header.is-scrolled {
  background: #fff;
  border-bottom-color: var(--color-border);
}

.notice-bar {
  background: #101a33;
  color: #d9e5ff;
  font-size: 12px;
}

.notice-inner {
  min-height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

.notice-inner a { color: #87b5ff; font-weight: 600; }

.header-inner {
  width: 100%;
  height: var(--header-height);
  padding: 0 24px;
  display: flex;
  align-items: center;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  color: #333333;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px 8px 8px 2px;
  background: linear-gradient(135deg, #4c8cff, #235de0);
  color: #fff;
  font-size: 15px;
  font-weight: 800;
}

.nav {
  display: flex;
  gap: 8px;
  margin-left: 36px;
}

.nav-link {
  font-size: 14px;
  font-weight: 400;
  color: #333333;
  padding: 8px 12px;
  position: relative;
}

.nav-link:hover {
  color: #333333;
}

.nav-link.is-active {
  color: #3a81ff;
  font-weight: 700;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 32px;
  height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.menu-toggle span {
  display: block;
  width: 100%;
  height: 2px;
  background: var(--color-text);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.menu-toggle.is-open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.is-open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.site-main {
  flex: 1;
}

.site-footer {
  background: var(--color-dark);
  color: #cdd3e0;
  padding: 42px 0 18px;
}

.footer-inner {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 24px;
  align-items: start;
  font-size: 14px;
}

.footer-sub {
  margin-top: 6px;
  color: #9aa3b5;
}

.footer-logo { color: #fff; }
.footer-brand p { max-width: 260px; margin: 14px 0 0; color: #8f9bb5; }
.footer-links { display: grid; gap: 10px; }
.footer-links a:hover { color: #fff; }
.footer-contact { display: grid; justify-content: end; text-align: right; gap: 4px; }
.footer-contact strong { color: #fff; font-size: 20px; }
.footer-contact span { color: #8f9bb5; font-size: 12px; }
.footer-bottom { margin-top: 32px; padding-top: 18px; border-top: 1px solid rgb(255 255 255 / 10%); color: #71809e; font-size: 12px; }

@media (max-width: 768px) {
  .menu-toggle {
    display: flex;
  }

  .nav {
    position: absolute;
    top: var(--header-height);
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    margin-left: 0;
    background: #fff;
    border-bottom: 1px solid var(--color-border);
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.25s ease;
  }

  .nav.is-open {
    max-height: 320px;
  }

  .nav-link {
    padding: 14px 24px;
    border-top: 1px solid var(--color-border);
  }

  .notice-inner { justify-content: space-between; gap: 10px; min-height: 38px; font-size: 11px; }
  .footer-inner { grid-template-columns: 1fr; }
  .footer-contact { justify-content: start; text-align: left; }
}
</style>
