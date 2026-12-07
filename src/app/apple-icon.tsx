import { ImageResponse } from 'next/og';
import IconComponent from '@/components/icon';

export const dynamic = 'force-static';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(<IconComponent fontSize={108} />, { ...size });
}
