"use client";

import { MessageCircle } from "lucide-react";

interface Props {
  title: string;
  url: string;
}

export function WhatsAppShareButton({ title, url }: Props) {
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${title} - ${url}`)}`;

  return (
    <a
      href={shareUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-semibold text-white transition hover:brightness-95"
    >
      <MessageCircle className="h-4 w-4" />
      Share on WhatsApp
    </a>
  );
}
