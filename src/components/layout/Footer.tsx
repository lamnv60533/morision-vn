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
      <Box color="white" py="5rem" w={{ base: "100%", md: "85%" }}>
        <Stack w="100%" direction={{ base: "column", md: "row" }}>
          <CellFooter
            title="Information"
            content={
              <>
                <Text mb="1.6rem">
                  Lorem ipsum dolor sit amet, consectet adipiscing elit, sed do
                  eiusmod tempor incididunt ut labore et dolore
                </Text>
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
          />
          <CellFooter
            title="Quick Links"
            content={
              <VStack
                alignSelf={"flex-start"}
                textAlign="left"
                alignItems={"flex-start"}
                spacing="2rem"
              >
                <Link variant={"footerLink"} href="#">
                  About Us
                </Link>
                <Link variant={"footerLink"} href="#">
                  Services
                </Link>
                <Link variant={"footerLink"} href="#">
                  Projects
                </Link>
                <Link variant={"footerLink"} href="#">
                  Pricing
                </Link>
                <Link variant={"footerLink"} href="#">
                  Contact Us
                </Link>
              </VStack>
            }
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
                  Individual Tax
                </Link>
                <Link variant={"footerLink"} href="#">
                  Business Tax
                </Link>
                <Link variant={"footerLink"} href="#">
                  Accounting
                </Link>
                <Link variant={"footerLink"} href="#">
                  Insurance Tax
                </Link>
                <Link variant={"footerLink"} href="#">
                  Finance Secure
                </Link>
              </VStack>
            }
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
                  Lorem ipsum dolor sit amet, consecte adipiscing elit, sed do
                  eiusmod
                </Text>
                <Button variant={"btnContact"} _hover={{}}>
                  MAKE APPOINTMENT
                </Button>
              </VStack>
            }
          />
        </Stack>
      </Box>
    </Flex>
  );
};

export default Footer;
