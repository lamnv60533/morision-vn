import { Box, Flex, Image, Link, Text, VStack } from "@chakra-ui/react";

const BlogCard = ({
  title,
  imgSrc,
  description,
}: {
  title: string;
  imgSrc: string;
  description: string;
}) => {
  return (
    <VStack
      w={{ md: "33.33%", base: "100%" }}
      bg="white"
      boxShadow={"0px 3px 15px 0px rgb(0 0 0 / 50%)"}
      color="black"
    >
      <Box w="100%" overflow={"hidden"}>
        <Link
          href="#"
          _hover={{
            ".blog-img": {
              transform: "scale(1.5) !important",
              transition: ".5s ease-in-out",
            },
          }}
        >
          <Image
            className="blog-img"
            transform="scale(1)"
            transition=".5s ease-in-out"
            src={imgSrc}
            w="100%"
            h="auto"
          />
        </Link>
      </Box>
      <Flex flexDirection={"column"} padding="2rem">
        <Link href="#" variant={"blogLink"}>
          <Text fontWeight={"bold"} fontSize={"1.7rem"}>
            {title}
          </Text>
        </Link>
        <Text fontSize={"1.5rem"} mt="1.5rem">
          {description}
        </Text>

        <Link href="#" variant={"blogLink"}>
          <Text fontSize={"1.6rem"} mt="2rem" mb="1.6rem">
            Read more: {title.substring(0, 11)}...
          </Text>
        </Link>
      </Flex>
    </VStack>
  );
};

export default BlogCard;
