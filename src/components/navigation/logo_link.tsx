import Link from "next/link";
import { usePathname } from 'next/navigation';

export default function LogoLink() {
  const pathname = usePathname();
  const isChinese = pathname === '/zh-CN' || pathname.startsWith('/zh-CN/');
  return (
    <Link
      href={isChinese ? '/zh-CN' : '/'}
      className="blackbox-logo text-sm font-semibold tracking-tight text-foreground hover:opacity-70"
    >
      <span aria-hidden="true">{"//"}</span> ERIC CHAN
    </Link>
  );
}

