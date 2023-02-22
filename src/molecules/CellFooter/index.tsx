import { Flex, StackProps, Text } from "@chakra-ui/react";
import React from "react";

const CellFooter = ({
  title,
  content,
  ...rest
}: {
  title: string;
  content: React.ReactNode;
} & StackProps) => {
  return (
    <Flex flexDirection={"column"} w={{ base: "100%", md: "33.33%" }} {...rest}>
      <Text
        as="h3"
        _before={{
          content: "''",
          position: "absolute",
          left: "0",
          bottom: "0",
          height: "2px",
          width: "70px",
          backgroundColor: "rgb(246, 142, 19) !important",
        }}
        fontSize="1.9rem"
        fontWeight={"bold"}
        pb="2rem"
        mb="2.5rem"
        position={"relative"}
      >
        {title}
      </Text>
      <Flex
        flexDirection={"column"}
        alignItems="flex-start"
        fontSize="1.4rem"
        color="white"
      >
        {content}
      </Flex>
    </Flex>
  );
};

export default CellFooter;
