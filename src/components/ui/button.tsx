import { Button as HeroUIButton } from '@heroui/react';

export function Button({ children, ...props }: React.ComponentProps<typeof HeroUIButton>) {
  return (
    <HeroUIButton {...props} className={`gap-2 bg-primary font-medium text-primary-foreground hover:bg-primary/90 rounded-sm ${props.className}`}>
      {children}
    </HeroUIButton>
  );
}