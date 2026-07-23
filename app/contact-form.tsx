"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Icon } from "../design-system/adapters/react-icons";
import { siteContent } from "../config/content";

type FieldName = "name" | "company" | "email" | "message" | "consent";
type FieldErrors = Partial<Record<FieldName, string>>;

const serviceOptions = [
  "Giải pháp công nghệ",
  "Chuyển đổi số",
  "Dịch vụ AI",
  "Tích hợp & Cloud",
  "Hạ tầng mạng & Bảo mật",
  "Trung tâm dữ liệu",
  "An ninh mạng (SOC)",
  "Vận hành & Bảo trì",
  "Tư vấn / chưa rõ",
] as const;

const budgetOptions = [
  "Dưới 500 triệu",
  "500 triệu – 2 tỷ",
  "2 – 10 tỷ",
  "Trên 10 tỷ",
  "Chưa xác định",
] as const;

function fieldValue(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [emailReady, setEmailReady] = useState(false);

  function clearError(name: FieldName) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailReady(false);

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: FieldErrors = {};
    const name = fieldValue(data, "name");
    const company = fieldValue(data, "company");
    const email = fieldValue(data, "email");
    const message = fieldValue(data, "message");
    const consent = data.get("consent") === "on";

    if (!name) nextErrors.name = "Vui lòng nhập họ và tên.";
    if (!company) nextErrors.company = "Vui lòng nhập công ty hoặc tổ chức.";
    if (!email) {
      nextErrors.email = "Vui lòng nhập email công việc.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Email chưa đúng định dạng.";
    }
    if (!message) nextErrors.message = "Vui lòng mô tả ngắn nhu cầu của bạn.";
    if (!consent) nextErrors.consent = "Bạn cần đồng ý để Jupiter Solution liên hệ.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      });
      return;
    }

    const service = fieldValue(data, "service") || "Tư vấn / chưa rõ";
    const phone = fieldValue(data, "phone") || "Không cung cấp";
    const budget = fieldValue(data, "budget") || "Chưa xác định";
    const subject = encodeURIComponent(
      `Yêu cầu tư vấn ${service} — ${company}`,
    );
    const body = encodeURIComponent(
      [
        `Họ và tên: ${name}`,
        `Công ty / Tổ chức: ${company}`,
        `Email: ${email}`,
        `Số điện thoại: ${phone}`,
        `Dịch vụ quan tâm: ${service}`,
        `Ngân sách dự kiến: ${budget}`,
        "",
        "Mô tả nhu cầu:",
        message,
      ].join("\n"),
    );

    setEmailReady(true);
    window.location.href = `mailto:${siteContent.contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit}>
      <div className="contact-form__grid">
        <label
          className="ui-field ui-field--lg"
          data-state={errors.name ? "error" : undefined}
        >
          <span className="ui-label">
            Họ và tên
            <span className="ui-label__required" aria-hidden="true">
              *
            </span>
          </span>
          <span className="ui-control">
            <input
              className="ui-input"
              name="name"
              autoComplete="name"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={() => clearError("name")}
            />
          </span>
          <span className="ui-help" id="name-error">
            {errors.name ?? ""}
          </span>
        </label>

        <label
          className="ui-field ui-field--lg"
          data-state={errors.company ? "error" : undefined}
        >
          <span className="ui-label">
            Công ty / Tổ chức
            <span className="ui-label__required" aria-hidden="true">
              *
            </span>
          </span>
          <span className="ui-control">
            <input
              className="ui-input"
              name="company"
              autoComplete="organization"
              aria-invalid={errors.company ? "true" : undefined}
              aria-describedby={errors.company ? "company-error" : undefined}
              onChange={() => clearError("company")}
            />
          </span>
          <span className="ui-help" id="company-error">
            {errors.company ?? ""}
          </span>
        </label>

        <label
          className="ui-field ui-field--lg"
          data-state={errors.email ? "error" : undefined}
        >
          <span className="ui-label">
            Email công việc
            <span className="ui-label__required" aria-hidden="true">
              *
            </span>
          </span>
          <span className="ui-control">
            <input
              className="ui-input"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={() => clearError("email")}
            />
          </span>
          <span className="ui-help" id="email-error">
            {errors.email ?? ""}
          </span>
        </label>

        <label className="ui-field ui-field--lg">
          <span className="ui-label">Số điện thoại</span>
          <span className="ui-control">
            <input
              className="ui-input"
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
            />
          </span>
          <span className="ui-help" />
        </label>

        <label className="ui-field ui-field--lg">
          <span className="ui-label">Dịch vụ quan tâm</span>
          <span className="ui-control">
            <select className="ui-select" name="service" defaultValue="">
              <option value="">Chọn dịch vụ</option>
              {serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <Icon
              className="ui-control__icon ui-control__icon--trailing"
              name="chevron-down"
            />
          </span>
          <span className="ui-help" />
        </label>

        <label className="ui-field ui-field--lg">
          <span className="ui-label">Ngân sách dự kiến</span>
          <span className="ui-control">
            <select className="ui-select" name="budget" defaultValue="">
              <option value="">Chọn khoảng ngân sách</option>
              {budgetOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <Icon
              className="ui-control__icon ui-control__icon--trailing"
              name="chevron-down"
            />
          </span>
          <span className="ui-help" />
        </label>

        <label
          className="ui-field ui-field--lg contact-form__wide"
          data-state={errors.message ? "error" : undefined}
        >
          <span className="ui-label">
            Mô tả nhu cầu
            <span className="ui-label__required" aria-hidden="true">
              *
            </span>
          </span>
          <span className="ui-control">
            <textarea
              className="ui-textarea ui-textarea--md"
              name="message"
              maxLength={1000}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={errors.message ? "message-error" : "message-help"}
              onChange={() => clearError("message")}
            />
          </span>
          <span
            className="ui-help"
            id={errors.message ? "message-error" : "message-help"}
          >
            {errors.message ?? "Tối đa 1.000 ký tự."}
          </span>
        </label>
      </div>

      <div className="contact-form__consent">
        <label className="ui-check">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            onChange={() => clearError("consent")}
          />
          <span className="ui-check__control" aria-hidden="true" />
          <span>
            Tôi đồng ý để Jupiter Solution liên hệ về yêu cầu này.
          </span>
        </label>
        {errors.consent ? (
          <p className="ui-help contact-form__consent-error" id="consent-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <button
        className="ui-button ui-button--primary ui-button--xl"
        type="submit"
      >
        <span>Gửi yêu cầu tư vấn</span>
        <Icon className="ui-button__icon" name="arrow-right" />
      </button>

      {emailReady ? (
        <div className="ui-alert ui-alert--success ui-alert--md" role="status">
          <Icon className="ui-alert__icon" name="circle-check" size="lg" />
          <div>
            <strong className="ui-alert__title">Nội dung đã sẵn sàng</strong>
            <p className="ui-alert__message">
              Ứng dụng email đã được mở. Kiểm tra nội dung rồi bấm gửi.
            </p>
          </div>
        </div>
      ) : null}
    </form>
  );
}
