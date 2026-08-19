import Image from 'next/image';
import { SECURECODE_LOGO } from '@/lib/identity';

export default function SecureCodeLogo({
  size = 20,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={SECURECODE_LOGO}
      alt="SecureCode"
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`.trim()}
    />
  );
}
