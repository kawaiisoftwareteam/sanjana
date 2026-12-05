"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAdminLang } from "@/lib/i18n";

export function ConfirmEditLink({
  href,
  className,
  title,
  messageEn = "Are you sure you want to edit this item?",
  messageJp = "これを編集してもよろしいですか？",
  children,
}: {
  href: string;
  className?: string;
  title?: string;
  messageEn?: string;
  messageJp?: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { lang } = useAdminLang();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const ok = window.confirm(lang === "jp" ? messageJp : messageEn);
    if (ok) router.push(href);
  };

  return (
    <a href={href} onClick={handleClick} title={title} aria-label={title} className={className}>
      {children}
    </a>
  );
}

export function ConfirmDeleteButton({
  className,
  title,
  messageEn = "Are you sure you want to delete this item? This cannot be undone.",
  messageJp = "本当に削除しますか？この操作は取り消せません。",
  children,
}: {
  className?: string;
  title?: string;
  messageEn?: string;
  messageJp?: string;
  children: React.ReactNode;
}) {
  const { lang } = useAdminLang();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!window.confirm(lang === "jp" ? messageJp : messageEn)) {
      e.preventDefault();
    }
  };

  return (
    <button type="submit" onClick={handleClick} title={title} aria-label={title} className={className}>
      {children}
    </button>
  );
}
