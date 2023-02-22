import {
  Box,
  BoxProps,
  Flex,
  FlexProps,
  Text,
  TextProps,
  VStack,
} from "@chakra-ui/react";
import React from "react";

const CardService = ({
  title,
  icon,
  titleProps,
  description,
  imgWrapper,
  ...rest
}: {
  title?: string;
  titleProps?: TextProps;
  icon: React.ReactNode;
  description?: string;
  imgWrapper?: BoxProps;
} & FlexProps) => {
  return (
    <Flex
      w="100%"
      borderRadius={"2rem"}
      p={{ base: "2rem 3rem", md: "5rem 3rem" }}
      boxShadow={"0px 3px 13px 0px rgb(0 0 0 / 26%)"}
      bg="white"
      zIndex={1}
      justifyContent={"center"}
      _hover={{
        cursor: "pointer",
        bgImage: "linear-gradient(180deg, #fd7e14 0%, #fb3f3f 100%)",
        color: "white",
        "& .icon-color": {
          color: "white !important",
        },
      }}
      {...rest}
    >
      <VStack
        spacing={{ md: "2rem", base: "1rem" }}
        justifyContent="flex-start"
      >
        <VStack
          spacing={"2rem"}
          justifyContent="center"
          minH={{ md: "12.5rem", base: "10rem" }}
          alignItems={"center"}
        >
          <Box
            className="icon-color"
            color="rgb(246, 142, 19)"
            w="4.5rem"
            h={{ base: "3.5rem", md: "4.5rem" }}
            {...imgWrapper}
          >
            {icon}
          </Box>
          <Text
            minH={"6rem"}
            fontSize={"2rem"}
            color="#0a1b65"
            fontWeight={"bold"}
            textAlign="center"
            {...titleProps}
          >
            {title}
          </Text>
        </VStack>
        <Text fontSize={"1.6rem"} textAlign="center">
          {description}
        </Text>
      </VStack>
    </Flex>
  );
};

export default CardService;
