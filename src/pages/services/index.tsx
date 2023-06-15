import {
  Box,
  Flex,
  ListItem,
  Text,
  UnorderedList,
  VStack,
} from "@chakra-ui/react";
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { services } from "utils/constants";

const Services = () => {
  const { id } = useParams();

  const detail = useMemo(() => {
    const item = services.find((el) => el.id === id);
    if (item) {
      return (
        <VStack py="3rem" alignItems={"flex-start"} spacing="1.5rem">
          <Text
            color="var(--primary-text-color)"
            fontWeight={"bold"}
            textAlign="center"
            variant="header"
          >
            {item.title}
          </Text>

          <VStack
            w="100%"
            fontSize={"1.6rem"}
            spacing="1.5rem"
            alignItems="flex-start"
          >
            {item.descriptions?.map((el) => (
              <Text lineHeight={"2.2rem"} key={el}>
                {el}
              </Text>
            ))}
          </VStack>

          {item.unorderedList && (
            <UnorderedList fontSize={"1.6rem"} ml="3rem">
              {item.unorderedList.map((item, index) => (
                <ListItem lineHeight={"2.2rem"} key={String(index) + "item"}>
                  {item}
                </ListItem>
              ))}
            </UnorderedList>
          )}
        </VStack>
      );
    }
    return (
      <Text
        color="var(--primary-text-color)"
        fontWeight={"bold"}
        textAlign="center"
        variant="header"
      >
        Content Not Found!
      </Text>
    );

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <>
      <Flex
        w={"100%"}
        minH="50rem"
        position={"relative"}
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <Box w={"100%"} px={{ base: "2rem", md: "7rem" }} pt="2rem" pb="4rem">
          {detail}
        </Box>
      </Flex>
    </>
  );
};

export default Services;
