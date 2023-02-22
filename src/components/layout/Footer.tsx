import {
  Box,
  Button,
  Center,
  CenterProps,
  Flex,
  HStack,
  Link,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import CellFooter from "molecules/CellFooter";
import React from "react";
import {
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaVimeoV,
  FaWifi,
} from "react-icons/fa";

const SocialWraper: React.FC<CenterProps> = ({ children }) => {
  return (
    <Center h="3.8rem" w="3.8rem" bg="rgb(246, 142, 19)" borderRadius={"50%"}>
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
      boxShadow={"0 0 4px 0 rgb(0 0 0 / 10%)"}
      bg="#05103F"
    >
      <Box
        color="white"
        py="5rem"
        w={{ base: "100%", md: "85%" }}
        px={{ base: "2rem", md: 0 }}
      >
        <Stack
          w="100%"
          direction={{ base: "column", md: "row" }}
          spacing={{ base: "2rem", md: 0 }}
        >
          <CellFooter
            title="Information"
            content={
              <>
                <Text mb="1.6rem">Email: info@hqco.com.vn</Text>
                <Text mb="1.6rem">Telephone: 028.3826.8276</Text>
                <HStack>
                  <SocialWraper>
                    <FaFacebookF size={"1.5rem"} />
                  </SocialWraper>
                  <SocialWraper>
                    <FaTwitter size={"1.5rem"} />
                  </SocialWraper>
                  <SocialWraper>
                    <FaVimeoV size={"1.5rem"} />
                  </SocialWraper>
                  <SocialWraper>
                    <FaWifi size={"1.5rem"} />
                  </SocialWraper>
                </HStack>
              </>
            }
            w={{ base: "100%", md: "30%" }}
          />

          <CellFooter
            title="Our Services"
            content={
              <VStack
                alignSelf={"flex-start"}
                textAlign="left"
                alignItems={"flex-start"}
                spacing="2rem"
              >
                <Link variant={"footerLink"} href="#">
                  Financial
                </Link>
                <Link variant={"footerLink"} href="#">
                  Auditing
                </Link>
                <Link variant={"footerLink"} href="#">
                  Accounting
                </Link>
                <Link variant={"footerLink"} href="#">
                  Taxation
                </Link>
                <Link variant={"footerLink"} href="#">
                  Management
                </Link>
                <Link variant={"footerLink"} href="#">
                  Business
                </Link>
              </VStack>
            }
            w={{ base: "100%", md: "30%" }}
          />
          <CellFooter
            title="Work Hours"
            content={
              <VStack
                alignSelf={"flex-start"}
                textAlign="left"
                alignItems={"flex-start"}
                spacing="2rem"
              >
                <Flex alignItems={"center"}>
                  <FaClock />{" "}
                  <Text ml="0.5rem">9 AM - 5 PM , Monday - Saturday</Text>
                </Flex>
                <Text>
                  Adrress: 3/F, Win Home Building 39-41 Le Thach, District 4, Ho
                  Chi Minh City, Vietnam
                </Text>
                <Button variant={"btnContact"} _hover={{}}>
                  MAKE APPOINTMENT
                </Button>
              </VStack>
            }
            w={{ base: "100%", md: "40%" }}
          />
        </Stack>
      </Box>
    </Flex>
  );
};

export default Footer;
