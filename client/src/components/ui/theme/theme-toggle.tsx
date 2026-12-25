
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";

type ThemeOption = "light" | "dark" | "system";

const THEME_OPTIONS: {
  value: ThemeOption;
  label: string;
  Icon: typeof Sun;
}[] = [
  {
    value: "light",
    label: "Light",
    Icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    Icon: Moon,
  },
  {
    value: "system",
    label: "System",
    Icon: Monitor,
  },
];

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Stable placeholder prevents server/client hydration mismatches.
  if (!mounted) {
    return (
      <div
        role="group"
        aria-label="Theme selection"
        className="inline-flex items-center gap-1 rounded-lg bg-secondary p-1"
      >
        {THEME_OPTIONS.map(({ value }) => (
          <button
            key={value}
            type="button"
            disabled
            aria-label={`${value} theme`}
            className="
              inline-flex h-10 w-10
              items-center justify-center
              rounded-lg
              text-secondary-foreground
              opacity-50
            "
          />
        ))}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Theme selection"
      className="inline-flex items-center gap-1 rounded-lg bg-secondary p-1"
    >
      {THEME_OPTIONS.map(({ value, label, Icon }) => {
        const isActive = theme === value;

        return (
          <button
            key={value}
            type="button"
            aria-label={`Use ${label.toLowerCase()} theme`}
            aria-pressed={isActive}
            title={`${label} theme`}
            onClick={() => setTheme(value)}
            className={`
              inline-flex h-10 w-10
              items-center justify-center
              rounded-lg
              transition-opacity
              hover:opacity-80
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-ring
              focus-visible:ring-offset-2
              focus-visible:ring-offset-background
              ${
                isActive
                  ? "bg-foreground text-background"
                  : "bg-transparent text-secondary-foreground"
              }
            `}
          >
            {/*
              Show the icon representing the selected theme,
              not the action to take. This makes all three
              options immediately recognizable.
            */}
            <Icon
              size={18}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
