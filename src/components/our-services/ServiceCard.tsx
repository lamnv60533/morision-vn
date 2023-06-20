import { Box, Flex, Image, Link, Text, VStack } from "@chakra-ui/react";

const ServiceCard = ({
  src,
  title,
  description,
}: {
  src: string;
  title: string;
  description?: string;
}) => {
  return (
    <VStack
      w={"100%"}
      h="100%"
      bg="white"
      boxShadow={"0 20px 70px -10px rgba(8,40,85,.4)"}
      color="black"
      _hover={{
        transition: ".2s ease-in-out",
        ".service-img": {
          transform: "scale(1.2) !important",
        },
        ".read-more": {
          color: "var(--orange-color)",
        },
      }}
    >
      <Box w="100%" overflow={"hidden"}>
        <Image
          className="service-img"
          transform="scale(1)"
          transition=".5s ease-in-out"
          src={src}
          w="100%"
          minH="24rem"
          maxH="24rem"
        />
      </Box>
      <Flex flexDirection={"column"} padding="2rem" flex={1}>
        <Text
          variant="title"
          fontWeight={"bold"}
          color="var(--blue-color)"
          className="service-title"
        >
          {title}
        </Text>
        <Text variant={"sub"} flex={1} py="1rem">
          {description}
        </Text>

        <Link
          href="#"
          variant={"blogLink"}
          justifySelf="flex-end"
          alignSelf={"flex-end"}
          className="read-more"
        >
          <Text fontSize={"1.6rem"} variant="sub" fontStyle={"italic"}>
            Read more...
          </Text>
        </Link>
      </Flex>
    </VStack>
  );
};

export default ServiceCard;
