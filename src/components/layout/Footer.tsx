import {
  Box,
  Center,
  CenterProps,
  Divider,
  Flex,
  Link,
  Text,
  VStack,
} from "@chakra-ui/react";
import CellFooter from "molecules/CellFooter";
import React from "react";
import { FaAddressCard, FaClock, FaLinkedin } from "react-icons/fa";

import { GrMail } from "react-icons/gr";

const SocialWraper: React.FC<CenterProps> = ({ children }) => {
  return (
    <Center
      h="3.8rem"
      w="3.8rem"
      bg="var(--secondary-text-color)"
      _hover={{
        bg: "var(--highlight-color)",
      }}
      borderRadius={"50%"}
    >
      {children}
    </Center>
  );
};

const Footer = () => {
  return (
    <Flex
      w={"100%"}
      position={"relative"}
      margin="0 auto"
      justifyContent={"center"}
      flexDirection="column"
      alignItems={"center"}
    >
      <VStack
        py="2rem"
        w={{ base: "100%", md: "85%" }}
        px={{ base: "2rem", md: 0 }}
      >
        <CellFooter
          title="Information"
          content={
            <>
              <VStack
                w="100%"
                alignItems={"flex-start"}
                spacing="1.5rem"
                fontSize={{ base: "1.2rem", md: "1.6rem" }}
              >
                <Flex alignItems={"center"}>
                  <GrMail color="var(--highlight-color)" />{" "}
                  <Text ml="0.5rem">Email: hello@hqco.com.vn</Text>
                </Flex>

                <Flex alignItems={"center"}>
                  <FaClock color="var(--highlight-color)" />{" "}
                  <Text ml="0.5rem">
                    Work hours: 8:30 - 17:30, Monday - Friday
                  </Text>
                </Flex>
                <Flex alignItems={"center"}>
                  <FaAddressCard color="var(--highlight-color)" />{" "}
                  <Text ml="0.5rem">
                    Adrress: 2<Text as="sup">nd</Text> Floor, Vina Home
                    Building, 39-41 Le Thach, District 4, Ho Chi Minh City,
                    Vietnam
                  </Text>
                </Flex>
              </VStack>
            </>
          }
        />
        <Divider my="1.5rem" />
        <Box alignSelf={"flex-end"} color="white">
          <Link href="https://www.linkedin.com/company/h&qadvisory/posts/?feedView=all&viewAsMember=true">
            <SocialWraper>
              <FaLinkedin size={"2rem"} />
            </SocialWraper>
          </Link>
        </Box>
      </VStack>
    </Flex>
  );
};

export default Footer;
