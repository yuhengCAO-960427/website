<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const active = ref(0)
const capabilities = [
  { icon: '✦', title: '智能应用开发', desc: '将知识、流程与智能体连接起来，让 AI 成为可运营的业务能力。', tags: ['智能体编排', '知识库', '业务助手'] },
  { icon: '◈', title: '云原生基础设施', desc: '以弹性、可靠、安全的云底座，支撑企业从试点验证到规模化增长。', tags: ['云迁移', '容器平台', '可观测性'] },
  { icon: '⌘', title: '数据智能服务', desc: '打通数据资产与经营场景，把数据转化为可执行的实时洞察。', tags: ['数据治理', '经营看板', '预测分析'] },
  { icon: '◌', title: '行业数字化方案', desc: '围绕真实业务场景，提供可复制、可持续运营的行业解决方案。', tags: ['场景咨询', '系统集成', '持续运营'] },
]
const selected = computed(() => capabilities[active.value])
const metrics = [
  { title: '技术驱动创新', content: '依托人工智能、大数据分析等数字技术，自主研发多款法务软硬件产品，实现法律服务流程线上化、风险预警智能化、管理决策数据化。' },
  { title: '全场景覆盖', content: '覆盖政务综治、公共法律、警调诉调、企业经营合规、用工管理、股权纠纷等多类场景，满足不同主体的多元法律服务需求。' },
  { title: '专业服务体系', content: '汇聚50000+持证执业律师与法务专家，建立标准化全链路闭环服务流程与质量管控机制，保障每一项服务的专业度与交付质量。' },
  { title: '成熟落地经验', content: '服务覆盖全国百余座城市，已为千余家政府机关、数万家企业提供落地服务，具备丰富的项目实施与运营经验。' },
]
const industries = ['智能制造', '零售消费', '园区运营', '现代服务']
</script>

<template>
  <div>
    <section class="hero"><div class="hero-grid"></div><div class="hero-aurora"></div><div class="container hero-inner"><div class="hero-copy"><p class="kicker"><i></i> AI + 云 + 数据一体化服务</p><h1>让每一项技术投入<br /><em>转化为增长的确定性</em></h1><p>哈基米面向企业真实业务场景，提供从智能应用、云原生底座到数据运营的一体化数字服务。</p><div class="actions"><RouterLink to="/contact" class="btn btn-primary">预约方案咨询　→</RouterLink><RouterLink to="/services" class="btn hero-outline">探索核心能力</RouterLink></div><small>已服务 500+ 企业客户　·　全流程专业交付</small></div><div class="hero-art" aria-hidden="true"><div class="radar-sweep"></div><div class="ring r1"><i></i><i></i><i></i></div><div class="ring r2"></div><div class="orbit orbit-a"><i></i></div><div class="orbit orbit-b"><i></i></div><div class="data-stream stream-one"><i></i><i></i><i></i></div><div class="data-stream stream-two"><i></i><i></i><i></i></div><div class="core"><b>HAJIMI</b><strong>AI</strong><span>智能中枢</span></div><div class="float top"><b>98.7%</b><span>业务稳定性</span></div><div class="float right"><b>↗ 实时洞察</b><span>数据持续增长</span></div><div class="float bottom"><b>✦</b><span>智能业务协同</span></div></div></div></section>
    <section class="metrics" aria-label="核心成果">
      <div class="metrics-inner">
        <article v-for="item in metrics" :key="item.title">
          <h2>{{ item.title }}</h2>
          <p>{{ item.content }}</p>
        </article>
      </div>
    </section>
    <section class="section"><div class="container"><div class="head"><div><p class="eyebrow">CORE CAPABILITIES</p><h2>全栈能力，连接业务每一个关键环节</h2></div><RouterLink to="/services">查看全部服务 →</RouterLink></div><div class="cap-layout"><div class="cap-list"><button v-for="(item,index) in capabilities" :key="item.title" :class="{active: active === index}" @click="active=index"><small>0{{ index + 1 }}</small><span><b>{{ item.title }}</b><em>{{ item.tags.join('　·　') }}</em></span><i>↗</i></button></div><article class="cap-feature"><span class="feature-icon">{{ selected.icon }}</span><p class="eyebrow">{{ selected.tags[0] }}</p><h3>{{ selected.title }}</h3><p>{{ selected.desc }}</p><div class="tags"><span v-for="tag in selected.tags" :key="tag">{{ tag }}</span></div><RouterLink to="/contact">获取专属方案 →</RouterLink></article></div></div></section>
    <section class="section section-alt"><div class="container"><p class="eyebrow">SCENARIO SOLUTIONS</p><h2 class="section-title align-left">从行业现场出发，构建可持续的数字竞争力</h2><p class="section-subtitle align-left">不止交付一套系统，更通过场景理解、技术实施与持续运营，让每一次升级产生业务结果。</p><div class="solutions"><article v-for="(name,index) in industries" :key="name" :class="`s${index}`"><small>0{{ index+1 }}</small><div class="art"><i></i><i></i><i></i></div><h3>{{ name }}</h3><p>{{ ['连接生产、设备与数据，提升组织协同与经营韧性。','以消费者旅程为中心，打通门店、会员、营销与履约。','用数字平台提升招商、运营、服务与安全管理效率。','让智能助手融入获客、交付、服务与经营决策。'][index] }}</p><RouterLink to="/about">了解方案 →</RouterLink></article></div></div></section>
    <section class="section"><div class="container proof"><div><p class="eyebrow">TRUSTED DELIVERY</p><h2>以专业交付，让复杂转型稳步发生</h2><p>从需求共创、方案设计到上线运营，我们以可衡量的目标、可追踪的过程和可持续的服务，陪伴企业完成每一次升级。</p><RouterLink class="btn btn-outline" to="/about">了解交付方法</RouterLink></div><div class="dashboard"><header><b>项目协同中心</b><span>运行中</span></header><div class="line" v-for="n in 4" :key="n"><i></i><b></b><em></em></div><footer><span>需求共创 <b>100%</b></span><span>方案实施 <b>86%</b></span><span>持续运营 <b>在线</b></span></footer></div></div></section>
    <section class="section clients"><div class="container"><p class="eyebrow center">OUR ECOSYSTEM</p><h2 class="section-title">与行业伙伴，共建智能新生态</h2><p class="section-subtitle">服务覆盖多类企业与组织，持续沉淀可复用的能力和实践。</p><div class="logos"><span v-for="name in ['制造先锋','云端零售','智享园区','远见物流','新程能源','灵动服务','华东科创','城市数智']" :key="name">{{name}}</span></div></div></section>
    <section class="container cta"><div><p class="eyebrow">START A CONVERSATION</p><h2>把下一个增长目标，变成现在就能行动的方案</h2><p>告诉我们你的行业、场景与挑战，专家团队将为你准备初步建议。</p></div><RouterLink to="/contact" class="btn">立即咨询　→</RouterLink></section>
  </div>
</template>

<style scoped>
.hero{position:relative;overflow:hidden;color:#153568;background:#eaf7ff url('/home-hero-background.png') center/cover no-repeat}.hero::after{position:absolute;inset:0;z-index:0;content:'';background:linear-gradient(90deg,rgb(245 252 255 / 88%) 0%,rgb(245 252 255 / 62%) 42%,transparent 72%)}.hero-grid,.hero-aurora,.hero-art{display:none}.hero-inner{position:relative;z-index:1;display:grid;grid-template-columns:1.08fr .92fr;align-items:center;min-height:625px}.kicker,.eyebrow{color:#2f6fed;font-size:12px;font-weight:700;letter-spacing:.1em}.kicker{color:#2465bb}.kicker i{display:inline-block;width:8px;height:8px;margin-right:8px;border-radius:50%;background:#287ceb;box-shadow:0 0 0 7px #287ceb22;animation:pulse 2s ease-out infinite}.hero h1{margin:16px 0;font-size:clamp(39px,4.2vw,59px);line-height:1.18;letter-spacing:-.05em}.hero h1 em{color:#166bce;font-style:normal}.hero-copy>p:not(.kicker){max-width:520px;color:#355575;font-size:17px;line-height:1.8}.actions{display:flex;gap:14px;margin:28px 0}.hero-outline{border-color:#2465bb88;color:#195190;background:#ffffff55}.hero-copy small{color:#416784}.metrics{border-bottom:1px solid var(--color-border)}.metrics-inner{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}.metrics-inner article{min-width:0;padding:48px;border-right:1px solid var(--color-border);background:#fff;transition:background .25s ease,color .25s ease}.metrics-inner article:last-child{border-right:0}.metrics-inner article:hover{background:linear-gradient(135deg,#aebdf8 0%,#d9e1fc 44%,#fff 100%)}.metrics-inner h2{margin:0;font-size:24px;font-weight:700;line-height:1.35}.metrics-inner p{margin:28px 0 0;color:var(--color-primary);font-size:16px;line-height:1.5;overflow-wrap:anywhere}.head{display:flex;align-items:end;justify-content:space-between;margin-bottom:42px}.head h2,.proof h2{max-width:650px;margin:10px 0 0;font-size:clamp(28px,3vw,38px);line-height:1.3}.head>a,.cap-feature>a,.solutions a{color:var(--color-primary);font-size:14px;font-weight:700}.cap-layout,.proof{display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:stretch}.cap-list{border-top:1px solid var(--color-border)}.cap-list button{display:grid;grid-template-columns:45px 1fr 25px;gap:14px;align-items:center;width:100%;padding:20px 6px;border:0;border-bottom:1px solid var(--color-border);background:none;text-align:left;cursor:pointer}.cap-list button.active{padding-left:13px;background:linear-gradient(90deg,#eef4ff,transparent)}.cap-list small{color:#8995a9}.cap-list b,.cap-list em{display:block}.cap-list b{font-size:18px}.cap-list em{margin-top:4px;color:var(--color-text-subtle);font-size:11px;font-style:normal}.cap-list i{color:var(--color-primary);font-style:normal}.cap-feature{min-height:385px;padding:40px;border-radius:15px;color:#fff;background:linear-gradient(145deg,#193a7d,#283aa1 70%,#604cbc)}.feature-icon{display:grid;place-items:center;width:48px;height:48px;margin-bottom:58px;border-radius:13px;background:#fff2;color:#b6dcff;font-size:27px}.cap-feature .eyebrow{color:#b8d5ff}.cap-feature h3{margin:10px 0;font-size:30px}.cap-feature>p:not(.eyebrow){color:#d5e4ff;line-height:1.75}.tags{display:flex;gap:8px;margin:19px 0}.tags span{padding:4px 8px;border:1px solid #fff4;border-radius:99px;color:#d4e8ff;font-size:11px}.cap-feature>a{color:#fff}.align-left{text-align:left;margin:10px 0}.solutions{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:42px}.solutions article{position:relative;min-height:320px;overflow:hidden;padding:24px;border:1px solid var(--color-border);border-radius:12px;background:#fff;transition:transform .25s,box-shadow .25s}.solutions article:hover{transform:translateY(-5px);box-shadow:var(--shadow-card)}.solutions small{color:var(--color-primary)}.solutions h3{margin:26px 0 9px}.solutions p{min-height:70px;color:var(--color-text-muted);font-size:13px;line-height:1.75}.art{position:absolute;right:20px;bottom:55px;width:85px;height:85px;border:1px solid #76baff;border-radius:50%;color:#76baff}.art i{position:absolute;inset:15px;border:1px solid currentColor;border-radius:50%}.art i:last-child{inset:32px;background:currentColor}.s1 .art{color:#a882eb}.s2 .art{color:#46bea9}.s3 .art{color:#eca856}.solutions a{position:absolute;bottom:22px}.proof{align-items:center}.proof>div>p:not(.eyebrow){max-width:470px;color:var(--color-text-muted);line-height:1.8}.dashboard{padding:22px;border:1px solid #d5e0f6;border-radius:14px;background:#f2f7ff;box-shadow:0 20px 40px #2f6fed18}.dashboard header{display:flex;justify-content:space-between;padding-bottom:17px;border-bottom:1px solid #d8e3f5;font-size:13px}.dashboard header span{padding:3px 8px;border-radius:9px;background:#dcf8e6;color:#15904d;font-size:11px}.line{display:grid;grid-template-columns:50px 1fr 55px;gap:12px;margin:18px 0}.line>*{height:7px;border-radius:8px;background:#d7e6fb}.line i{background:#8fbaff}.line b{background:linear-gradient(90deg,#7dacfc 70%,#d7e6fb 70%)}.dashboard footer{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.dashboard footer span{display:grid;gap:5px;padding:12px;border-radius:8px;background:#fff;color:#79869a;font-size:11px}.dashboard footer b{color:#283d67;font-size:16px}.clients{border-top:1px solid var(--color-border)}.center{display:block;text-align:center}.logos{display:grid;grid-template-columns:repeat(4,1fr);margin-top:40px;border:1px solid var(--color-border);border-right:0;border-bottom:0}.logos span{display:grid;place-items:center;min-height:84px;border-right:1px solid var(--color-border);border-bottom:1px solid var(--color-border);color:#8a94a7;font-weight:700}.cta{display:flex;align-items:center;justify-content:space-between;gap:30px;margin-bottom:88px;padding:48px 58px;border-radius:16px;color:#fff;background:linear-gradient(115deg,#143372,#256ad8 66%,#4b8af0)}.cta h2{max-width:660px;margin:10px 0;font-size:clamp(25px,3vw,34px)}.cta p:not(.eyebrow){color:#d3e3ff}.cta .eyebrow{color:#aed2ff}.cta .btn{background:#fff;color:var(--color-primary)}@keyframes pulse{50%{box-shadow:0 0 0 12px #69dbff00}}@media(prefers-reduced-motion:reduce){.hero *{animation-duration:.01ms!important;animation-iteration-count:1!important}}@media(max-width:1024px){.metrics-inner{grid-template-columns:repeat(2,minmax(0,1fr))}.metrics-inner article:nth-child(2n){border-right:0}.metrics-inner article:nth-child(-n+2){border-bottom:1px solid var(--color-border)}.solutions{grid-template-columns:repeat(2,1fr)}.cap-layout,.proof{gap:32px}}@media(max-width:768px){.hero-inner{display:block;min-height:0;padding:70px 0 45px}.hero h1{font-size:37px}.hero-copy>p:not(.kicker){font-size:15px}.metrics-inner article{padding:19px 16px}.head>a{display:none}.cap-layout,.proof{grid-template-columns:1fr}.cap-feature{padding:30px;min-height:340px}.feature-icon{margin-bottom:35px}.solutions{grid-template-columns:1fr}.logos{grid-template-columns:repeat(2,1fr)}.cta{display:grid;margin-bottom:56px;padding:32px 25px}.cta .btn{justify-self:start}}@media(max-width:480px){.metrics-inner{grid-template-columns:minmax(0,1fr)}.metrics-inner article{border-right:0}.metrics-inner article:not(:last-child){border-bottom:1px solid var(--color-border)}}
.metrics-inner article,
.metrics-inner p {
  color: #333333;
}

.hero {
  background-position: center top;
}

.metrics-inner article:hover {
  background: linear-gradient(135deg, #c5defd 0%, #eaf4ff 48%, #fff 100%);
}

/* 成果区：大标题 + 内容区，标题与内容间距 28px */
.metrics-inner article {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.metrics-inner h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.35;
}

.metrics-inner p {
  margin: 0;
  font-size: 16px;
  line-height: 1.5;
}
</style>
