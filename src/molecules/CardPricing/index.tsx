import {
  Button,
  Divider,
  Flex,
  FlexProps,
  HStack,
  Text,
  TextProps,
  VStack,
} from "@chakra-ui/react";
import { FaCheck } from "react-icons/fa";

const CardPrincing = ({
  title,
  items,
  description,
  titleProps,
  customContent,
  ...rest
}: {
  title?: string;
  titleProps?: TextProps;
  description?: string;
  items?: string[];
  customContent?: React.ReactNode;
} & FlexProps) => {
  return (
    <Flex
      flexDirection={"column"}
      alignItems="flex-start"
      color="black"
      p="3rem"
      borderTopRadius={"1rem"}
      w={{ base: "100%", md: "25%" }}
      minH="45rem"
      {...rest}
    >
      {customContent ? (
        customContent
      ) : (
        <>
          <VStack w="100%" spacing={"2rem"}>
            <Text
              fontSize={"2.2rem"}
              color="#0a1b65"
              fontWeight="bold"
              {...titleProps}
            >
              {title}
            </Text>
            <Text fontSize={"1.6rem"}>{description}</Text>
          </VStack>
          <Divider my="3rem" />
          <VStack w="100%" spacing={"2rem"} mb="2rem">
            {items?.map((el, index) => (
              <HStack w="100%" key={String(index)}>
                <FaCheck size={"1.6rem"} color="rgb(246, 142, 19)" />
                <Text fontSize={"1.6rem"} fontWeight="bold" as="span">
                  {el}
                </Text>
              </HStack>
            ))}
          </VStack>
          <Button
            variant={"btnContact"}
            fontSize="1.3rem"
            px="3rem"
            letterSpacing={"0.2rem"}
            w="100%"
            _hover={{}}
          >
            Purchase Now
          </Button>
        </>
      )}
    </Flex>
  );
};

export default CardPrincing;
