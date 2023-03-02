import {
  Box,
  BoxProps,
  Flex,
  FlexProps,
  Text,
  TextProps,
  VStack,
} from "@chakra-ui/react";
import React, { useRef } from "react";

const CardService = ({
  title,
  icon,
  titleProps,
  description,
  imgWrapper,
  srcHoverIcon,
  ...rest
}: {
  title?: string;
  titleProps?: TextProps;
  icon: React.ReactNode;
  description?: string | string[];
  imgWrapper?: BoxProps;
  srcHoverIcon?: string;
} & FlexProps) => {
  const iconRef = useRef<HTMLDivElement>(null);
  const srcIcon = useRef<string>("");

  const onMouseOver = () => {
    const current = iconRef.current;
    const node = current?.childNodes?.[0] as HTMLElement;
    if (srcHoverIcon && current && node) {
      srcIcon.current = node.getAttribute("src") ?? "";
      node.setAttribute("src", srcHoverIcon);
    }
  };

  const onMouseOut = () => {
    const current = iconRef.current;
    const node = current?.childNodes?.[0] as HTMLElement;
    if (srcHoverIcon && current && node) {
      node.setAttribute("src", srcIcon.current);
    }
  };
  return (
    <Flex
      w="100%"
      borderRadius={"2rem"}
      p={{ base: "2rem 3rem", md: "3rem" }}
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
      onMouseOver={onMouseOver}
      onMouseOut={onMouseOut}
      {...rest}
    >
      <VStack
        spacing={{ md: "1rem", base: "1rem" }}
        justifyContent="flex-start"
        w="100%"
      >
        <VStack spacing={"2rem"} justifyContent="center" alignItems={"center"}>
          <Box
            className="icon-color"
            color="rgb(246, 142, 19)"
            w="4.5rem"
            h={{ base: "3.5rem", md: "4.5rem" }}
            ref={iconRef}
            {...imgWrapper}
          >
            {icon}
          </Box>
          <Text
            minH={{ md: "6rem", base: "unset" }}
            fontSize={"2rem"}
            color="#0a1b65"
            fontWeight={"bold"}
            textAlign="center"
            {...titleProps}
          >
            {title}
          </Text>
        </VStack>

        {typeof description === "string" ? (
          <Text fontSize={"1.6rem"} lineHeight="2.2rem" textAlign="left">
            {description}
          </Text>
        ) : (
          <VStack
            w="100%"
            fontSize={"1.6rem"}
            spacing="1.5rem"
            alignItems="flex-start"
          >
            {description?.map((el) => (
              <Text lineHeight={"2.2rem"} key={el}>
                {el}
              </Text>
            ))}
          </VStack>
        )}
      </VStack>
    </Flex>
  );
};

export default CardService;
