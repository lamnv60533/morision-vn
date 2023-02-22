import { Avatar, HStack, VStack, Text } from "@chakra-ui/react";
import React from "react";

const UserComment = ({
  message,
  name,
  imgSrc,
  position,
}: {
  message: string;
  name: string;
  imgSrc: string;
  position: string;
}) => {
  return (
    <VStack
      w={{ md: "33.33%", base: "100%" }}
      bg="white"
      boxShadow={"0px 3px 15px 0px rgb(0 0 0 / 50%)"}
      borderRadius="2rem"
      p="3rem"
      color="black"
      spacing={"3rem"}
    >
      <Text fontSize={"2.2rem"}>{message}</Text>
      <HStack>
        <Avatar size="2xl" src={`${imgSrc}`} />
        <VStack alignItems={"flex-starts"} flex={1}>
          <Text fontSize={"1.8rem"} fontWeight="bold" whiteSpace={"nowrap"}>
            {name}
          </Text>
          <Text fontSize={"1.5rem"}>{position}</Text>
        </VStack>
      </HStack>
    </VStack>
  );
};

export default UserComment;
