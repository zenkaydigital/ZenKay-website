import React from "react";
import * as LucideIcons from "lucide-react";

interface IconProps extends Omit<React.ComponentProps<"svg">, "ref"> {
  name: string;
  className?: string;
  size?: number;
}

export default function Icon({ name, className, size = 24, ...props }: IconProps) {
  // Access the Lucide icon dynamically
  const IconComponent = (LucideIcons as any)[name];

  if (!IconComponent) {
    // Return a default icon if name doesn't match
    const DefaultIcon = LucideIcons.HelpCircle;
    return <DefaultIcon className={className} size={size} {...props} />;
  }

  return <IconComponent className={className} size={size} {...props} />;
}
