import { Flex } from "@chakra-ui/react";
import AboutUs from "components/about-us";
import Intro from "components/intro";
import OurClients from "components/our-clients";
import OurServices from "components/our-services";

const Home = () => {
  return (
    <>
      <Intro />
      <Flex
        w={"100%"}
        minH="50rem"
        position={"relative"}
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <OurServices />
        <OurClients />
        <AboutUs />
      </Flex>
    </>
  );
};

export default Home;
