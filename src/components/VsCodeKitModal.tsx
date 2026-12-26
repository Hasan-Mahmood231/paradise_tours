/**
 * Quiet informational modal listing the standalone plain HTML + Bootstrap 5 +
 * Express + PostgreSQL (pg) + Nodemailer files generated under /paradise-tours/
 * for direct copy-paste use in VS Code.
 */

import { X, FolderOpen, FileCode2 } from 'lucide-react';

interface VsCodeKitModalProps {
  open: boolean;
  onClose: () => void;
}

const FILES = [
  'paradise-tours/server.js',
  'paradise-tours/db.js',
  'paradise-tours/mailer.js',
  'paradise-tours/schema.sql',
  'paradise-tours/seed.sql',
  'paradise-tours/.env.example',
  'paradise-tours/package.json',
  'paradise-tours/README.md',
  'paradise-tours/public/index.html',
  'paradise-tours/public/tour.html',
  'paradise-tours/public/css/style.css',
  'paradise-tours/public/js/app.js',
  'paradise-tours/public/js/tour.js',
  'paradise-tours/public/images/mahodand.jpg',
  'paradise-tours/public/images/lake.jpg',
  'paradise-tours/public/images/mushkpuri.jpg',
  'paradise-tours/public/images/logo-dark.png',
];

export function VsCodeKitModal({ open, onClose }: VsCodeKitModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="VS Code PostgreSQL Starter Kit"
      onClick={onClose}
    >
      <div
        className="dark-surface w-full max-w-[580px] rounded-2xl border border-white/[0.14] bg-[#0b0e14] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <FolderOpen className="h-5 w-5 text-[#e5ad24]" />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                VS Code Starter Kit
              </h3>
              <p className="text-xs text-[#919bad]">
                Plain HTML5, Bootstrap 5, Vanilla JS, Express, PostgreSQL (pg) &amp; Nodemailer
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-[#cbd2df] hover:bg-white/[0.08]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#a8b1c0]">
          A complete standalone copy of this project — with parameterized PostgreSQL queries, <code className="font-mono text-[#eef1f5]">schema.sql</code>, <code className="font-mono text-[#eef1f5]">seed.sql</code>, Nodemailer placeholders, and step-by-step setup instructions — is included inside the <code className="font-mono text-[#f4d170]">/paradise-tours/</code> folder in your project files.
        </p>

        <div className="mt-4 max-h-60 overflow-y-auto rounded-xl border border-white/[0.08] bg-[#070a0f] p-3">
          <ul className="space-y-1.5 text-xs">
            {FILES.map((file) => (
              <li key={file} className="flex items-center gap-2 font-mono text-[#cdd5e2]">
                <FileCode2 className="h-3.5 w-3.5 shrink-0 text-[#7d889d]" />
                <span>{file}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary-light cursor-pointer rounded-lg px-5 py-2 text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
