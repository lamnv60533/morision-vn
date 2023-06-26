import { Divider, Flex } from "@chakra-ui/react";
import Footer from "components/layout/Footer";
import Header from "components/layout/Header";
import { useRef, useState } from "react";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";

const LayoutContainer = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [isFixed, setFixed] = useState<boolean>(false);

  useEffect(() => {
    const current = contentRef?.current;
    const handleScroll = (e: any) => {
      if (e.target?.scrollTop > 100) {
        setFixed(true);
        return;
      }
      if (e.target?.scrollTop <= 100) {
        setFixed(false);
        return;
      }
    };
    current?.addEventListener("scroll", handleScroll);
    return () => {
      current?.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Flex
      h="100vh"
      overflow={"hidden"}
      overflowY="auto"
      flexDir={"column"}
      position="relative"
      // bgImage={"url('/img/background-hero.jpeg')"}
      // bgRepeat="no-repeat"
      // bgSize={"cover"}
      ref={contentRef}
      id="root-container"
    >
      <Header isFixed={isFixed} />
      <Flex flex={1} flexDir="column" position={"relative"} px="1.5rem">
        <Outlet />
      </Flex>
      <Divider />
      <Footer />
    </Flex>
  );
};
export default LayoutContainer;
