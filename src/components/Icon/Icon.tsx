import * as Icons from 'tabler-icons-react';

interface IconProps {
  name: keyof typeof Icons;
  size?: number;
  className?: string;
}

export default function Icon({ name, size = 24, className }: IconProps) {
  const IconComponent = Icons[name] as React.ComponentType<{ size?: number; className?: string }>;

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return <IconComponent size={size} className={className} />;
}
