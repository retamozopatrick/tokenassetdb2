import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ''}`} aria-label="TokenAsset">
      <Image
        src="/logo.png"
        alt="TokenAsset"
        width={768}
        height={461}
        priority
        className="logo-img"
      />
    </span>
  );
}
