import {
  Box,
  Center,
  CenterProps,
  Divider,
  Flex,
  HStack,
  Image,
  Link,
  Text,
  VStack,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import CellFooter from "molecules/CellFooter";
import React from "react";
import { FaClock, FaLinkedin } from "react-icons/fa";

import { GrMail } from "react-icons/gr";
import { MenuListPage, services } from "utils/constants";
import { routes } from "utils/routes";

const SocialWraper: React.FC<CenterProps> = ({ children }) => {
  return (
    <Center
      h="3rem"
      w="3rem"
      bg="transparent"
      color="var(--gray-color)"
      border="1px solid var(--gray-color)"
      _hover={{
        color: "var(--highlight-color)",
        border: "1px solid var(--highlight-color)",
      }}
      borderRadius={"0.5rem"}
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
        <Wrap spacing={"1rem"} justify="space-between" w="100%">
          <WrapItem w={{ base: "90%", "2lg": "calc(50% - 1rem)" }}>
            <CellFooter
              title="Contact us"
              content={
                <>
                  <VStack
                    w="100%"
                    alignItems={"flex-start"}
                    spacing="1.5rem"
                    fontSize={{ base: "1.2rem", md: "1.5rem" }}
                    color="var(--blue-color)"
                  >
                    <Flex alignItems={"center"}>
                      <GrMail />{" "}
                      <Text ml="0.5rem">Email: hello@hqco.com.vn</Text>
                    </Flex>

                    <Flex alignItems={"center"}>
                      <FaClock />{" "}
                      <Text ml="0.5rem">
                        Working hours: 8:30 - 17:30, Monday - Friday
                      </Text>
                    </Flex>
                    <Text>
                      Vietnam office: 2<Text as="sup">nd</Text> Floor, Vina Home
                      Building, 39-41 Le Thach, District 4, Ho Chi Minh City,
                      Vietnam
                    </Text>
                    <Text>
                      Singapore office: 10 Anson Road, International Plaza,
                      Singapore
                    </Text>
                    <HStack w="100%" justifyContent={"flex-start"}>
                      <Text>Follow us: </Text>
                      <Link
                        href="https://www.linkedin.com/company/h&qadvisory/posts/?feedView=all&viewAsMember=true"
                        color="var(--white-color)"
                        display={"flex"}
                      >
                        <SocialWraper>
                          <FaLinkedin size={"2rem"} />
                        </SocialWraper>
                      </Link>
                    </HStack>
                  </VStack>
                </>
              }
            />
          </WrapItem>
          <WrapItem w={{ base: "90%", "2lg": "20%" }}>
            <CellFooter
              title="Our services"
              content={
                <>
                  <VStack spacing={"1rem"} w="100%" alignItems={"flex-start"}>
                    {MenuListPage[2].items?.map((el, index) => (
                      <Link
                        key={el.url}
                        variant={"footerLink"}
                        href={`${routes.ServiceDetail}${el.url}`}
                        color="var(--blue-color)"
                        fontSize={{ base: "1.2rem", md: "1.5rem" }}
                        whiteSpace="nowrap"
                      >
                        {el.title}
                      </Link>
                    ))}
                  </VStack>
                </>
              }
            />
          </WrapItem>
          <WrapItem w={{ base: "90%", "2lg": "28%" }}>
            <Box
              as="iframe"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d244.97612771585491!2d106.70627610798198!3d10.763891857572077!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f697a37d2e7%3A0xde473654665c5f2!2zU-G7kSAzOSwgNDEgTMOqIFRo4bqhY2gsIFBoxrDhu51uZyAxMiwgUXXhuq1uIDQsIFRow6BuaCBwaOG7kSBI4buTIENow60gTWluaCA3MDAwMDAsIFZpZXRuYW0!5e0!3m2!1sen!2sus!4v1687286509111!5m2!1sen!2sus"
              width="100%"
              height="70%"
              alignSelf={"center"}
            ></Box>
          </WrapItem>
        </Wrap>

        <Divider my="1.5rem" />

        <HStack w="100%" justifyContent={"space-between"}>
          <Image
            h="4.5rem"
            src="/img/logo-tax-1.png"
            marginLeft={"2rem"}
          ></Image>
        </HStack>
      </VStack>
    </Flex>
  );
};

export default Footer;
