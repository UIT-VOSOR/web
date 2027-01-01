"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { routes } from "@/lib/routes";

import { Icon, type IconName } from "./icon";

const items: { label: string; description: string; href: string; icon: IconName }[] = [
  {
    label: "Tạo bài đăng",
    description: "Đính kèm Proposal hoặc Package",
    href: routes.newPost,
    icon: "edit",
  },
  {
    label: "Mở phiên Present",
    description: "Giới thiệu trực tiếp bằng video",
    href: routes.newPresentSession,
    icon: "play-lg",
  },
];

/** Nút “+” nổi. Không hiển thị với Khách và tài khoản Bị chặn (BR15). */
export function CreateButton() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="flex flex-col items-end gap-3">
      {open && (
        <ul
          id="create-menu"
          className="pointer-events-auto flex w-[290px] flex-col gap-0.5 rounded-panel border border-border-default bg-surface-card p-2"
        >
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-control p-2.5 hover:bg-surface-canvas-admin"
              >
                <Icon name={item.icon} size={22} />
                <span className="flex flex-col">
                  <span className="text-body font-semibold">{item.label}</span>
                  <span className="text-cap text-text-muted">{item.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? "Đóng menu tạo" : "Tạo mới"}
        aria-expanded={open}
        aria-controls={open ? "create-menu" : undefined}
        onClick={() => setOpen(!open)}
        className={`pointer-events-auto flex size-[60px] cursor-pointer items-center justify-center rounded-pill border border-border-default ${
          open ? "bg-surface-volunteer text-text-primary" : "bg-action-primary text-surface-card"
        }`}
      >
        <Icon name={open ? "close-lg" : "plus"} />
      </button>
    </div>
  );
}
