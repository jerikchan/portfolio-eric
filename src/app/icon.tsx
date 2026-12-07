import { ImageResponse } from 'next/og';
import IconComponent from '@/components/icon';

export const dynamic = 'force-static';
export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(<IconComponent fontSize={18} />, { ...size });
}
