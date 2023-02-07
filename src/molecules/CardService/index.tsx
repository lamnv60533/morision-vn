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
      p="5rem 3rem"
      boxShadow={"0px 3px 13px 0px rgb(0 0 0 / 26%)"}
      bg="white"
      {...rest}
    >
      <VStack spacing={"2rem"} justifyContent="center">
        <Box w="4.5rem" h="4.5rem" {...imgWrapper}>
          {icon}
        </Box>
        <Text
          minH={"6rem"}
          fontSize={"2rem"}
          color="#0a1b65"
          fontWeight={"bold"}
          {...titleProps}
        >
          {title}
        </Text>
        <Text fontSize={"1.6rem"} textAlign="center">
          {description}
        </Text>
      </VStack>
    </Flex>
  );
};

export default CardService;
