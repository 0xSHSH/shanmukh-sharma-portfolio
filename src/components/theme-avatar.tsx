'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ThemeAvatarProps {
  name: string;
  initials: string;
  className?: string;
  src?: string;
}

export function ThemeAvatar({
  name,
  initials,
  className,
  src = '/shanmukh-profile.png',
}: ThemeAvatarProps) {
  return (
    <Avatar className={cn('relative overflow-hidden', className)}>
      <Image
        src={src}
        alt={`${name} profile photo`}
        fill
        priority
        sizes="160px"
        className="object-cover object-center"
      />
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  );
}
