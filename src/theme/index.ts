import { extendTheme } from "@chakra-ui/react";
import { buttonStyle } from "theme/button";
import { drawerStyle } from "theme/drawer";
import { linkStyle } from "theme/link";
import { textStyle } from "theme/text";

const config = {
  initialColorMode: "light",
  //  If true, your app will change color mode based on the user's system preferences.
  useSystemColorMode: false,
};

const theme = extendTheme({
  config,
  styles: {
    global: {
      // styles for the `body`

      body: {
        minHeight: "-webkit-fill-available",
        height: "100vh",
        color: "var(--main-text-color)",
      },
    },
  },
  breakpoints: {
    base: "320px",
    md: "950px",
  },
  components: {
    Link: linkStyle,
    Drawer: drawerStyle,
    Button: buttonStyle,
    Text: textStyle,
  },
});

export default theme;
