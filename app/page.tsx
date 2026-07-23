import type { CSSProperties } from "react";
import { Icon } from "../design-system/adapters/react-icons";
import { siteContent } from "../config/content";
import { ContactForm } from "./contact-form";
import { MotionObserver } from "./motion-observer";

function revealOrder(order: number) {
  return { "--reveal-order": order } as CSSProperties;
}

export default function Home() {
  return (
    <>
      <MotionObserver />
      <a className="ui-sr-only skip-link" href="#noi-dung">
        Bỏ qua điều hướng
      </a>

      <header className="site-header">
        <div className="site-container site-header__inner">
          <a className="brand" href="#trang-chu" aria-label="Jupiter Solution — Trang chủ">
            <img
              className="brand__logo"
              src={siteContent.brand.logo}
              alt={siteContent.brand.logoAlt}
              width="56"
              height="56"
            />
            <span className="brand__name">
              Jupiter
              <small>Solution</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Điều hướng chính">
            {siteContent.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="ui-button ui-button--primary ui-button--lg header-cta"
            href="#lien-he"
          >
            Gửi yêu cầu
          </a>

          <details className="ui-dropdown ui-dropdown--lg mobile-nav">
            <summary>
              <Icon name="menu" size="lg" />
              Menu
            </summary>
            <nav className="ui-dropdown__menu" aria-label="Điều hướng di động">
              {siteContent.navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="noi-dung">
        <section className="hero" id="trang-chu" aria-labelledby="hero-heading">
          <img
            className="hero__image"
            src="/jupiter-hero.jpg"
            alt=""
            width="3840"
            height="2160"
            fetchPriority="high"
          />
          <div className="hero__planet-glow" aria-hidden="true" />
          <div className="hero__overlay" />
          <div className="site-container hero__inner">
            <h1 className="hero__brand" id="hero-heading" aria-label="Jupiter Solution">
              <span className="hero__wordmark">{siteContent.hero.title}</span>
              <span className="hero__solution">{siteContent.hero.subtitle}</span>
            </h1>
          </div>
        </section>

        <section className="section intro-section" aria-labelledby="intro-title">
          <div className="site-container intro-layout" data-reveal>
            <div className="section-heading">
              <p className="section-kicker">{siteContent.introduction.kicker}</p>
              <h2 id="intro-title">{siteContent.introduction.heading}</h2>
            </div>
            <div className="intro-copy">
              <p>{siteContent.introduction.description}</p>
              <div className="intro-actions">
                <a
                  className="ui-button ui-button--primary ui-button--xl"
                  href="#lien-he"
                >
                  Trao đổi bài toán
                  <Icon className="ui-button__icon" name="arrow-right" />
                </a>
                <a
                  className="ui-button ui-button--secondary ui-button--xl"
                  href="#dich-vu"
                >
                  Xem phạm vi dịch vụ
                </a>
              </div>
            </div>
            <dl className="intro-facts">
              {siteContent.introduction.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          className="section section--soft services-section"
          id="dich-vu"
          aria-labelledby="services-title"
        >
          <div className="site-container">
            <div className="section-heading section-heading--center" data-reveal>
              <p className="section-kicker">Dịch vụ</p>
              <h2 id="services-title">Mỗi lớp công nghệ là một phạm vi triển khai riêng.</h2>
              <p>
                Phạm vi được chia rõ để dễ kiểm soát trách nhiệm, nhưng vẫn dùng chung
                kiến trúc, dữ liệu, bảo mật và tiêu chuẩn vận hành.
              </p>
            </div>

            <div className="service-grid">
              {siteContent.services.map((service, index) => (
                <article
                  className="ui-card ui-card--lg service-card"
                  data-reveal
                  key={service.number}
                  style={revealOrder(index)}
                >
                  <header className="service-card__header">
                    <span className="service-card__number">{service.number}</span>
                    <p>{service.eyebrow}</p>
                  </header>
                  <h3>{service.title}</h3>
                  <p className="service-card__description">{service.description}</p>
                  <div className="service-card__technical">
                    <h4>Phạm vi kỹ thuật</h4>
                    <ul>
                      {service.technical.map((item) => (
                        <li key={item}>
                          <Icon name="circle-check" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <footer className="service-card__stack" aria-label="Công nghệ liên quan">
                    {service.stack.map((item) => (
                      <span className="ui-badge ui-badge--brand ui-badge--md" key={item}>
                        {item}
                      </span>
                    ))}
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section capabilities-section" id="nang-luc" aria-labelledby="capabilities-title">
          <div className="site-container">
            <div className="section-heading" data-reveal>
              <p className="section-kicker">Năng lực kỹ thuật</p>
              <h2 id="capabilities-title">
                Thiết kế để hệ thống có thể giải thích, kiểm soát và cải tiến.
              </h2>
              <p>
                Năng lực không chỉ nằm ở công nghệ sử dụng, mà ở cách các quyết định
                được ghi nhận, kiểm chứng và vận hành sau phát hành.
              </p>
            </div>

            <div className="capability-grid">
              {siteContent.capabilities.map((capability, index) => (
                <article
                  className="capability-panel"
                  data-reveal
                  key={capability.number}
                  style={revealOrder(index)}
                >
                  <span className="capability-panel__number">{capability.number}</span>
                  <div>
                    <h3>{capability.title}</h3>
                    <p>{capability.description}</p>
                    <p className="capability-panel__detail">{capability.detail}</p>
                    <div className="capability-panel__tags">
                      {capability.tags.map((tag) => (
                        <span className="ui-badge ui-badge--md" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section section--soft team-section"
          id="doi-ngu"
          aria-labelledby="team-title"
        >
          <div className="site-container">
            <div className="team-intro" data-reveal>
              <div className="section-heading">
                <p className="section-kicker">Đội ngũ</p>
                <h2 id="team-title">Nhóm liên ngành, cùng chịu trách nhiệm về một kết quả.</h2>
              </div>
              <p>{siteContent.team.intro}</p>
            </div>

            <div className="team-grid">
              {siteContent.team.roles.map((role, index) => (
                <article
                  className="ui-card ui-card--md team-card"
                  data-reveal
                  key={role.title}
                  style={revealOrder(index)}
                >
                  <span className="team-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{role.title}</h3>
                  <p>{role.detail}</p>
                </article>
              ))}
            </div>

            <div className="team-model" data-reveal>
              <div>
                <p className="section-kicker">Mô hình phối hợp</p>
                <h3>Một nhịp làm việc từ kiến trúc đến vận hành.</h3>
              </div>
              <ul>
                {siteContent.team.model.map((item) => (
                  <li key={item}>
                    <Icon name="circle-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section delivery-section" id="quy-trinh" aria-labelledby="delivery-title">
          <div className="site-container delivery-layout">
            <div className="section-heading section-heading--sticky" data-reveal>
              <p className="section-kicker">Quy trình kỹ thuật</p>
              <h2 id="delivery-title">Mỗi giai đoạn đều có đầu ra có thể kiểm chứng.</h2>
              <p>
                Quy trình giữ cho thay đổi nhỏ, phản hồi sớm và rủi ro kỹ thuật được xử
                lý trước khi trở thành chi phí vận hành.
              </p>
              <a className="ui-button ui-button--secondary ui-button--lg" href="#lien-he">
                Thảo luận lộ trình
              </a>
            </div>

            <ol className="delivery-list">
              {siteContent.delivery.map((step, index) => (
                <li data-reveal key={step.number} style={revealOrder(index)}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    <small>{step.output}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="section section--soft partners-section"
          id="doi-tac"
          aria-labelledby="partners-title"
        >
          <div className="site-container">
            <div className="section-heading section-heading--center" data-reveal>
              <p className="section-kicker">Đối tác công nghệ</p>
              <h2 id="partners-title">Hệ sinh thái phục vụ hạ tầng và an toàn vận hành.</h2>
              <p>
                Các nền tảng được lựa chọn theo yêu cầu kiến trúc, khả năng tích hợp và
                mô hình vận hành của từng doanh nghiệp.
              </p>
            </div>
            <ul className="partner-grid">
              {siteContent.partners.map((partner, index) => (
                <li
                  className="ui-card ui-card--md"
                  data-reveal
                  key={partner.name}
                  style={revealOrder(index)}
                >
                  <strong>{partner.name}</strong>
                  <span>{partner.scope}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="section contact-section"
          id="lien-he"
          aria-labelledby="contact-title"
        >
          <div className="site-container contact-layout">
            <div className="contact-copy" data-reveal>
              <div className="section-heading">
                <p className="section-kicker">Liên hệ</p>
                <h2 id="contact-title">Bắt đầu từ bài toán và ràng buộc thực tế.</h2>
                <p>
                  Mô tả ngắn hệ thống hiện tại, mục tiêu và mốc thời gian. Jupiter
                  Solution sẽ cùng bạn xác định bước khảo sát kỹ thuật phù hợp.
                </p>
              </div>

              <address className="contact-details">
                <a href={`mailto:${siteContent.contact.email}`}>
                  <Icon name="mail" size="lg" />
                  {siteContent.contact.email}
                </a>
                <a href={`tel:${siteContent.contact.phoneHref}`}>
                  <Icon name="message-circle" size="lg" />
                  {siteContent.contact.phoneDisplay}
                </a>
                <p>{siteContent.contact.address}</p>
              </address>
            </div>

            <div className="ui-card ui-card--lg contact-card" data-reveal>
              <div className="ui-card__header">
                <h3 className="ui-card__title">Gửi yêu cầu tư vấn</h3>
              </div>
              <div className="ui-card__body">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container site-footer__main">
          <div>
            <a className="brand brand--footer" href="#trang-chu">
              <img
                className="brand__logo"
                src={siteContent.brand.logo}
                alt={siteContent.brand.logoAlt}
                width="56"
                height="56"
                loading="lazy"
              />
              <span className="brand__name">
                Jupiter
                <small>Solution</small>
              </span>
            </a>
            <p>Kiến trúc rõ ràng. Hệ thống vận hành được.</p>
          </div>
          <nav aria-label="Điều hướng cuối trang">
            {siteContent.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="site-footer__contact">
            <a href={`mailto:${siteContent.contact.email}`}>
              {siteContent.contact.email}
            </a>
            <a href={`tel:${siteContent.contact.phoneHref}`}>
              {siteContent.contact.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="site-container site-footer__legal">
          <span>© 2026 {siteContent.brand.legalName}.</span>
          <span>Jupiter Solution</span>
        </div>
      </footer>
    </>
  );
}
