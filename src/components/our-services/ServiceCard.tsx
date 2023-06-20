import { Box, HStack, Image, Text, VStack } from "@chakra-ui/react";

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
    <HStack
      w="100%"
      h="100%"
      minH="25rem"
      spacing={"1.5rem"}
      boxShadow={"0px 3px 15px 0px rgb(0 0 0 / 50%)"}
      p="1.5rem"
      borderRadius={"1.5rem"}
      _hover={{
        ".blog-img": {
          transform: "scale(1.05) !important",
          transition: ".2s ease-in-out",
        },
        ".service-title": {
          color: "var(--orange-color)",
          transition: ".2s ease-in-out",
        },
      }}
    >
      <VStack
        flex={1}
        h="100%"
        border="3px solid var(--orange-color)"
        borderRadius={"1.5rem"}
        p="1rem"
        alignItems={"flex-start"}
        spacing="1.5rem"
      >
        <Text
          variant="title"
          fontWeight={"bold"}
          color="var(--blue-color)"
          className="service-title"
        >
          {title}
        </Text>
        <Text variant={"description"} flex={1}>
          {description}
        </Text>
        {/* <Link
          w="fit-content"
          alignSelf={"flex-end"}
          justifySelf="flex-end"
          variant={"hoverLink"}
          textDecoration="underline"
        >
          <Text as="span" fontStyle={"italic"}>
            Read more...
          </Text>
        </Link> */}
      </VStack>
      <Box
        w="40%"
        h={"100%"}
        display="flex"
        justifyContent={"center"}
        borderRadius="1.5rem"
        overflow={"hidden"}
      >
        <Image
          fit={"cover"}
          src={src}
          w="100%"
          className="blog-img"
          transform="scale(1)"
          transition=".5s ease-in-out"
        />
      </Box>
    </HStack>
  );
};

export default ServiceCard;
