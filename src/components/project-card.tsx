import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import Markdown from 'react-markdown';

interface Props {
  title: string;
  subtitle?: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  image?: string;
  video?: string;
  badge?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
}

export function ProjectCard({
  title,
  subtitle,
  href,
  description,
  dates,
  tags,
  link,
  image,
  video,
  badge,
  links,
  className,
}: Props) {
  const media = (
    <div className="aspect-video w-full overflow-hidden border-b bg-muted">
      {video ? (
        <video
          src={video}
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none h-full w-full object-cover object-top"
        />
      ) : null}
      {image ? (
        <Image
          src={image}
          alt={`${title} project screenshot`}
          width={1280}
          height={720}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : null}
    </div>
  );

  return (
    <Card className="group flex h-full flex-col overflow-hidden border transition-all duration-300 ease-out hover:border-primary/50 hover:shadow-lg">
      {href ? (
        <Link
          href={href}
          target={href.startsWith('/') ? undefined : '_blank'}
          rel="noopener noreferrer"
          className={cn('block cursor-pointer', className)}
        >
          {media}
        </Link>
      ) : (
        <div className={cn('block', className)}>{media}</div>
      )}
      <CardHeader className="px-2">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="mt-1 text-base">{title}</CardTitle>
            {badge ? (
              <Badge variant="secondary" className="shrink-0 text-[10px]">
                {badge}
              </Badge>
            ) : null}
          </div>
          {subtitle ? (
            <p className="font-sans text-xs text-muted-foreground">{subtitle}</p>
          ) : null}
          {dates && <time className="font-sans text-xs">{dates}</time>}
          <div className="hidden font-sans text-xs underline print:visible">
            {link
              ?.replace('https://', '')
              .replace('www.', '')
              .replace('/', '')}
          </div>
          <div className="line-clamp-3 text-pretty">
            <Markdown className="prose max-w-full font-sans text-xs text-muted-foreground dark:prose-invert">
              {description}
            </Markdown>
          </div>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col px-2">
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <Badge
                className="px-1 py-0 text-[10px]"
                variant="secondary"
                key={tag}
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      <CardFooter className="px-2 pb-2">
        {links && links.length > 0 && (
          <div className="flex flex-row flex-wrap items-start gap-1">
            {links
              ?.filter((item) => Boolean(item?.href))
              .map((item, idx) => (
                <Link
                  href={item.href}
                  key={idx}
                  target={item.href.startsWith('/') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                >
                  <Badge className="flex gap-2 px-2 py-1 text-[10px]">
                    {item.icon}
                    {item.type}
                  </Badge>
                </Link>
              ))}
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
