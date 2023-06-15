import {
  Box,
  BoxProps,
  Flex,
  FlexProps,
  ListItem,
  Text,
  TextProps,
  UnorderedList,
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
  unorderedList,
  ...rest
}: {
  title?: string;
  titleProps?: TextProps;
  icon: React.ReactNode;
  description?: string | string[];
  imgWrapper?: BoxProps;
  srcHoverIcon?: string;
  unorderedList?: string[];
} & FlexProps) => {
  const iconRef = useRef<HTMLDivElement>(null);

  /**
   * TODO
   * const srcIcon = useRef<string>("");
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
   */
  return (
    <Flex
      w="100%"
      borderRadius={"2rem"}
      p={{ base: "2rem", md: "3rem" }}
      boxShadow={"0px 3px 13px 0px rgb(0 0 0 / 26%)"}
      bg="white"
      zIndex={1}
      justifyContent={"center"}
      _hover={{
        cursor: "pointer",
        // bgImage: "linear-gradient(180deg, #fd7e14 0%, #fb3f3f 100%)",
        // color: "white",
        // "& .icon-color": {
        //   color: "white !important",
        // },
      }}
      // onMouseOver={onMouseOver}
      // onMouseOut={onMouseOut}
      {...rest}
    >
      <VStack
        spacing={{ md: "1rem", base: "1rem" }}
        justifyContent="flex-start"
        w="100%"
      >
        <VStack
          spacing={"2rem"}
          justifyContent="center"
          alignItems={"center"}
          w="100%"
        >
          <Box
            className="icon-color"
            color="rgb(246, 142, 19)"
            w="100%"
            h={"100%"}
            display="flex"
            justifyContent={"center"}
            ref={iconRef}
            {...imgWrapper}
          >
            {icon}
          </Box>
          <Text
            minH={{ md: "6rem", base: "unset" }}
            color="var(--primary-text-color)"
            fontWeight={"bold"}
            textAlign="center"
            variant="description"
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
        {unorderedList && (
          <UnorderedList fontSize={"1.6rem"} ml="3rem">
            {unorderedList.map((item, index) => (
              <ListItem lineHeight={"2.2rem"} key={String(index) + "item"}>
                {item}
              </ListItem>
            ))}
          </UnorderedList>
        )}
      </VStack>
    </Flex>
  );
};

export default CardService;
