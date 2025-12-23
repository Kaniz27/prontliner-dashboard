"use client";

import { ConfigProvider, App } from "antd";
import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "../lib/store";

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [screen, setScreen] = useState<"small" | "medium" | "large">("large");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setScreen("small");
      else if (w < 1024) setScreen("medium");
      else setScreen("large");
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const isSmall = screen === "small";
  const isMedium = screen === "medium";

  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            borderRadius: isSmall ? 1 : 2,
            fontFamily: "Inter",
            colorPrimary: "#016966",
            controlOutline: "#1E3A3A",
            controlOutlineWidth: 1,
            fontSize: isSmall ? 12 : isMedium ? 13 : 14,
          },
          components: {
            Button: {
              controlOutline: "transparent",
              defaultShadow: "0 0 0 rgba(0,0,0,0)",
              primaryShadow: "0 0 0 rgba(0,0,0,0)",
            },
            Menu: {
              itemMarginBlock: 0,
              itemSelectedBg: "#016966",
              itemSelectedColor: "#ffffff",
              itemMarginInline: 0,
              subMenuItemBg: "#f9fafb",

              // Responsive menu spacing
              itemHeight: isSmall ? 36 : 40,
              itemPaddingInline: isSmall ? 12 : 20,
            },

            Spin: {
              dotSize: isSmall ? 30 : 40,
              dotSizeLG: isSmall ? 45 : 60,
              dotSizeSM: isSmall ? 16 : 20,
              colorPrimary: "#016966",
            },

            Table: {
              headerBg: "#f0f0f0",
              padding: isSmall ? 8 : 12,
            },
            Segmented: {
              itemSelectedBg: "#016966",
              itemSelectedColor: "#ffffff",
            },
          },
        }}
      >
        <App>{children}</App>
      </ConfigProvider>
    </Provider>
  );
}
