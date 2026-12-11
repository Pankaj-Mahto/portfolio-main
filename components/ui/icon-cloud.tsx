"use client";

import { useEffect, useMemo, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import {
  Cloud,
  fetchSimpleIcons,
  renderSimpleIcon,
  type SimpleIcon,
} from "react-icon-cloud";

export const cloudProps = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      paddingTop: 40,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

export const renderCustomIcon = (
  icon: SimpleIcon,
  theme: "light" | "dark"
) => {
  const bgHex = theme === "light" ? "#f4f3ef" : "#0d1018";
  const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff";
  const minContrastRatio = theme === "dark" ? 2 : 1.2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: React.MouseEvent) => e.preventDefault(),
    },
  });
};

interface IconCloudProps {
  iconSlugs?: string[];
  imageArray?: string[];
}

export default function IconCloud({ iconSlugs = [], imageArray }: IconCloudProps) {
  const [data, setData] = useState<Awaited<
    ReturnType<typeof fetchSimpleIcons>
  > | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (iconSlugs.length > 0) {
      fetchSimpleIcons({ slugs: iconSlugs }).then(setData);
    }
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!data) return null;
    return Object.values(data.simpleIcons).map((icon) =>
      renderCustomIcon(icon, theme || "dark")
    );
  }, [data, theme]);

  return (
    // @ts-expect-error cloud props typing mismatch
    <Cloud {...cloudProps}>
      <>
        {renderedIcons}
        {imageArray &&
          imageArray.length > 0 &&
          imageArray.map((image, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={index}
              height={42}
              width={42}
              alt="icon"
              src={image}
            />
          ))}
      </>
    </Cloud>
  );
}
