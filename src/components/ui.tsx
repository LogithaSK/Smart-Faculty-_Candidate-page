import React from "react";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";

export function Logo() {
  return (
    <span className="brand-logo">
      <span>CHENNAI</span>
      <span>INSTITUTE OF</span>
      <span>TECHNOLOGY</span>
    </span>
  );
}

export function Input({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label>
      {label}
      <input
        required={required}
        type={type}
        value={value}
        placeholder={placeholder || label}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function Textarea({
  label,
  value,
  onChange,
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="wide-field">
      {label}
      <textarea
        required={required}
        value={value}
        placeholder={placeholder || label}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
  required,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label>
      {label}
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{placeholder || "Select"}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

export function Detail({
  label,
  value,
  wide,
}: {
  label: string;
  value: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "detail wide" : "detail"}>
      <span>{label}</span>
      <b>:</b>
      <strong>{value}</strong>
    </div>
  );
}

export function FormStep({
  title,
  children,
  onSubmit,
  onBack,
  submitText = "Next",
  screenClass = "page-shell",
}: {
  title: string;
  children: React.ReactNode;
  onSubmit: () => void;
  onBack?: () => void;
  submitText?: string;
  screenClass?: string;
}) {
  return (
    <main className={screenClass}>
      <section className="panel">
        {title && <h1>{title}</h1>}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
        >
          {children}
          <div className="actions">
            {onBack && (
              <button className="secondary" onClick={onBack} type="button">
                <ArrowLeft size={16} />
                Back
              </button>
            )}
            <button className="primary" type="submit">
              {submitText}{" "}
              {submitText === "Submit" ? (
                <Send size={16} />
              ) : (
                <ArrowRight size={16} />
              )}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
