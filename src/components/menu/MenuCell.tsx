import { VStack, Text, Link } from "@chakra-ui/react";
import React from "react";

interface Props {
  title: string;
  items?: { title: React.ReactNode; url?: string }[];
}

const MenuCell = ({ title, items }: Props) => {
  return (
    <VStack w="22rem" alignItems={"flex-start"} px="1rem">
      <Text
        fontWeight="bold"
        textTransform={"uppercase"}
        fontSize="1.4rem"
        cursor={"pointer"}
      >
        {title}
      </Text>
      {items?.map((el, index) => (
        <Link key={String(index)} variant={"linkItem"} href={el.url ?? "#"}>
          {el.title}
        </Link>
      ))}
    </VStack>
  );
};

export default MenuCell;
