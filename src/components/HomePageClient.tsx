'use client';

import { FormEvent, useState } from "react";

const gallerySlides = [
  {
    "src": "/assets/store-reception-lounge.png",
    "alt": "中国高端宠物洗护店接待与等候区",
    "title": "接待等候区",
    "copy": "温润木饰面、石材前台和产品陈列，让家长等待时也能看见专业与秩序。",
    "label": "查看接待等候区"
  },
  {
    "src": "/assets/store-wash-spa.png",
    "alt": "中国高端宠物洗护店可视化洗护水疗区",
    "title": "可视洗护区",
    "copy": "玻璃分区、独立洗护台和防滑地面，兼顾清洁动线与宠物安全感。",
    "label": "查看可视洗护区"
  },
  {
    "src": "/assets/store-grooming-studio.png",
    "alt": "中国高端宠物洗护店吹干美容造型区",
    "title": "吹干美容区",
    "copy": "低噪吹风、升降美容台和整洁工具位，适合精修造型与皮毛护理收尾。",
    "label": "查看吹干美容区"
  }
];

const faqItems = [
  {
    "question": "第一次来的幼宠可以洗护吗？",
    "answer": "可以。建议完成必要免疫后再到店，第一次会安排更短的适应流程，先让宠物熟悉环境和护理师。"
  },
  {
    "question": "猫咪和狗狗会一起等待吗？",
    "answer": "会尽量错峰并分区安排。猫咪可预约相对安静的时段，减少陌生声音和气味刺激。"
  },
  {
    "question": "严重打结需要额外收费吗？",
    "answer": "会先评估打结程度并说明处理方式。轻微打结通常包含在护理中，严重打结会根据耗时另行确认。"
  }
];
const openFaqIcon = "−";
const closedFaqIcon = "+";
const submittedMessage = "预约意向已记录。正式上线时可接入微信、短信或门店系统。";

export default function HomePageClient() {
  const [openFaqs, setOpenFaqs] = useState([0]);
  const [formMessage, setFormMessage] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const toggleFaq = (index: number) => {
    setOpenFaqs((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  };

  const showSlide = (index: number) => {
    setCurrentSlide((index + gallerySlides.length) % gallerySlides.length);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage(submittedMessage);
    event.currentTarget.reset();
  };

  return (
    <>
  <header className="site-header">
    <div className="container nav">
      <a className="brand" href="#top" aria-label="返回首页">
        <span className="brand-mark" aria-hidden="true">爪</span>
        <span>暖爪宠物洗护</span>
      </a>
      <nav className="nav-links" aria-label="主导航">
        <a href="#services">服务</a>
        <a href="#packages">套餐</a>
        <a href="#process">流程</a>
        <a href="#reviews">评价</a>
        <a href="#contact">联系</a>
      </nav>
      <a className="btn btn-primary" href="#contact">立即预约</a>
    </div>
  </header>

  <main id="top">
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">上海静安区 · 猫狗洗护美容</p>
          <h1>把每一次洗护，做成宠物愿意配合的温柔体验。</h1>
          <p className="hero-copy">暖爪宠物洗护为猫狗提供基础清洁、皮毛护理、美容造型和幼宠适应洗。我们使用分区护理台、低噪吹风和可视化流程，让家长放心，也让毛孩子少一点紧张。</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">预约到店</a>
            <a className="btn btn-ghost" href="tel:13800008888">电话咨询</a>
          </div>
          <div className="stats" aria-label="门店亮点">
            <div className="stat">
              <strong>1 对 1</strong>
              <span>专属护理师跟进</span>
            </div>
            <div className="stat">
              <strong>30+</strong>
              <span>护理细节检查</span>
            </div>
            <div className="stat">
              <strong>10:00</strong>
              <span>每日营业至 20:00</span>
            </div>
          </div>
        </div>
        <aside className="hero-card" aria-label="门店护理场景">
          <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80" alt="护理师为狗狗洗护" />
          <div className="hero-note">
            <div>
              <strong>今日可约 4 个时段</strong>
              <span>建议提前 2 小时预约，猫咪可安排安静护理间。</span>
            </div>
            <a className="btn btn-ghost" href="#contact">查看时间</a>
          </div>
        </aside>
      </div>
    </section>

    <section id="services">
      <div className="container">
        <div className="section-head">
          <h2>洗护服务</h2>
          <p>从基础清洁到造型护理，每一步都先确认宠物状态，再选择适合的水温、洗剂和吹干方式。</p>
        </div>
        <div className="grid-3">
          <article className="card">
            <div className="icon" aria-hidden="true">澡</div>
            <h3>基础洗护</h3>
            <p>包含梳毛、洗澡、吹干、耳道清洁、足底毛修剪、指甲修剪和肛门腺护理。</p>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">剪</div>
            <h3>美容造型</h3>
            <p>根据品种、季节和家长偏好设计造型，兼顾可爱外观与日常打理便利。</p>
          </article>
          <article className="card">
            <div className="icon" aria-hidden="true">护</div>
            <h3>皮毛护理</h3>
            <p>针对打结、掉毛、干燥和敏感皮肤提供温和护理建议，降低洗后不适。</p>
          </article>
        </div>
      </div>
    </section>

    <section className="packages" id="packages">
      <div className="container">
        <div className="section-head">
          <h2>推荐套餐</h2>
          <p>价格为示例参考，实际会根据体型、毛量、打结程度和宠物配合度在到店评估后确认。</p>
        </div>
        <div className="grid-3">
          <article className="card">
            <h3>轻松净护</h3>
            <div className="price"><strong>¥98</strong><span>起</span></div>
            <ul className="package-list">
              <li>✓ 基础洗澡吹干</li>
              <li>✓ 指甲与足底护理</li>
              <li>✓ 耳道基础清洁</li>
            </ul>
            <a className="btn btn-ghost" href="#contact">咨询套餐</a>
          </article>
          <article className="card featured">
            <span className="badge">人气</span>
            <h3>精致全护</h3>
            <div className="price"><strong>¥168</strong><span>起</span></div>
            <ul className="package-list">
              <li>✓ 基础洗护全套</li>
              <li>✓ 深层梳理去浮毛</li>
              <li>✓ 局部修剪与护理建议</li>
            </ul>
            <a className="btn btn-primary" href="#contact">预约这个</a>
          </article>
          <article className="card">
            <h3>美容造型</h3>
            <div className="price"><strong>¥268</strong><span>起</span></div>
            <ul className="package-list">
              <li>✓ 全身洗护</li>
              <li>✓ 品种造型或定制造型</li>
              <li>✓ 护理后照片反馈</li>
            </ul>
            <a className="btn btn-ghost" href="#contact">了解详情</a>
          </article>
        </div>
      </div>
    </section>

    <section id="process">
      <div className="container process">
        <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80" alt="两只干净放松的狗狗" />
        <div>
          <div className="section-head">
            <h2>护理流程</h2>
            <p>我们把流程做清楚，也把宠物的情绪放在流程里。</p>
          </div>
          <div className="steps">
            <article className="step">
              <span className="step-number">01</span>
              <div>
                <h3>到店评估</h3>
                <p>确认皮肤状态、毛发打结、情绪反应和过往护理禁忌。</p>
              </div>
            </article>
            <article className="step">
              <span className="step-number">02</span>
              <div>
                <h3>分区洗护</h3>
                <p>按体型和品种安排洗护台，使用温和洗剂和低刺激手法。</p>
              </div>
            </article>
            <article className="step">
              <span className="step-number">03</span>
              <div>
                <h3>吹干修整</h3>
                <p>控制噪音和风温，完成足底、指甲、耳道等细节护理。</p>
              </div>
            </article>
            <article className="step">
              <span className="step-number">04</span>
              <div>
                <h3>反馈建议</h3>
                <p>交付护理结果，说明皮毛状态和下次护理建议周期。</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head">
          <h2 id="gallery-title">门店环境</h2>
          <p>明亮、通风、分区清洁，猫咪和狗狗尽量错峰安排，减少等待和互相打扰。</p>
        </div>
        <div className="store-carousel" aria-label={"门店环境轮播图"}>
          <div className="store-carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
            {gallerySlides.map((slide) => (
              <article className="store-slide" key={slide.src}>
                <img src={slide.src} alt={slide.alt} />
                <div className="store-slide-caption">
                  <h3>{slide.title}</h3>
                  <p>{slide.copy}</p>
                </div>
              </article>
            ))}
          </div>
          <button className="carousel-btn prev" type="button" aria-label={"上一张门店环境图"} onClick={() => showSlide(currentSlide - 1)}>‹</button>
          <button className="carousel-btn next" type="button" aria-label={"下一张门店环境图"} onClick={() => showSlide(currentSlide + 1)}>›</button>
          <div className="carousel-dots" aria-label={"选择门店环境图"}>
            {gallerySlides.map((slide, index) => (
              <button className={`carousel-dot${index === currentSlide ? " active" : ""}`} type="button" aria-label={slide.label} onClick={() => showSlide(index)} key={slide.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
    <section className="reviews" id="reviews">
      <div className="container">
        <div className="section-head">
          <h2>家长评价</h2>
          <p>比洗得干净更重要的，是宠物愿意下次再来。</p>
        </div>
        <div className="grid-3">
          <article className="card">
            <div className="review-top">
              <span className="avatar">周</span>
              <div>
                <strong>周女士 · 柯基家长</strong>
                <div className="stars" aria-label="五星评价">★★★★★</div>
              </div>
            </div>
            <p>狗狗以前很怕吹风，这次护理师一直安抚，还会发照片给我看进度，洗完毛很蓬松。</p>
          </article>
          <article className="card">
            <div className="review-top">
              <span className="avatar">林</span>
              <div>
                <strong>林先生 · 布偶猫家长</strong>
                <div className="stars" aria-label="五星评价">★★★★★</div>
              </div>
            </div>
            <p>猫咪单独安排了安静房间，没有和狗狗混在一起，护理结束后状态也比较放松。</p>
          </article>
          <article className="card">
            <div className="review-top">
              <span className="avatar">许</span>
              <div>
                <strong>许女士 · 泰迪家长</strong>
                <div className="stars" aria-label="五星评价">★★★★★</div>
              </div>
            </div>
            <p>造型剪得自然，不会太夸张。护理师还提醒我耳朵有点红，后续观察很有帮助。</p>
          </article>
        </div>
      </div>
    </section>

    <section aria-labelledby="faq-title">
      <div className="container">
        <div className="section-head">
          <h2 id="faq-title">常见问题</h2>
          <p>预约前想确认的事，我们先放在这里。</p>
        </div>
        <div className="faq-wrap">
          {faqItems.map((item, index) => {
            const isOpen = openFaqs.includes(index);
            return (
              <article className={`faq-item${isOpen ? " open" : ""}`} key={item.question}>
                <button className="faq-question" type="button" aria-expanded={isOpen} onClick={() => toggleFaq(index)}>
                  <span>{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">{isOpen ? openFaqIcon : closedFaqIcon}</span>
                </button>
                <div className="faq-answer">{item.answer}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    <section className="contact" id="contact">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">预约联系</p>
          <h2>告诉我们宠物的情况，帮你安排合适时段。</h2>
          <p>门店信息为示例，可在页面中直接替换为真实电话、地址和营业时间。</p>
          <div className="info-list">
            <div className="info-item">
              <span aria-hidden="true">电</span>
              <div>
                <b>电话</b>
                <span><a href="tel:13800008888">138-0000-8888</a></span>
              </div>
            </div>
            <div className="info-item">
              <span aria-hidden="true">址</span>
              <div>
                <b>地址</b>
                <span>上海市静安区星河路 88 号</span>
              </div>
            </div>
            <div className="info-item">
              <span aria-hidden="true">时</span>
              <div>
                <b>营业时间</b>
                <span>每日 10:00-20:00</span>
              </div>
            </div>
          </div>
        </div>
        <form id="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              家长称呼
              <input name="name" type="text" placeholder="例如：王女士" required />
            </label>
            <label>
              联系电话
              <input name="phone" type="tel" placeholder="请输入手机号" required />
            </label>
          </div>
          <div className="form-row">
            <label>
              宠物类型
              <select name="pet" required>
                <option value="">请选择</option>
                <option>狗狗</option>
                <option>猫咪</option>
                <option>其他小宠</option>
              </select>
            </label>
            <label>
              想预约的服务
              <select name="service" required>
                <option value="">请选择</option>
                <option>基础洗护</option>
                <option>精致全护</option>
                <option>美容造型</option>
                <option>皮毛护理咨询</option>
              </select>
            </label>
          </div>
          <label>
            补充说明
            <textarea name="note" placeholder="例如：毛量较多、怕吹风、希望周末上午到店"></textarea>
          </label>
          <button className="btn btn-primary" type="submit">提交预约意向</button>
          <p className="form-message" id="form-message" role="status" aria-live="polite">{formMessage}</p>
        </form>
      </div>
    </section>
  </main>

  <footer className="site-footer">
    <div className="container footer-inner">
      <span>© 2026 暖爪宠物洗护 · 示例单页网站</span>
      <a href="tel:13800008888">138-0000-8888</a>
    </div>
  </footer>
    </>
  );
}
