import { Box, Flex, FlexProps, Text, VStack } from "@chakra-ui/react";

const CaseStudies = ({
  title,
  imgSrc,
  description,
  ...rest
}: {
  imgSrc: string;
  title?: string;
  description?: string;
} & FlexProps) => {
  return (
    <Flex
      bgImage={`url(${imgSrc})`}
      backgroundRepeat=" no-repeat"
      backgroundSize="cover"
      backgroundAttachment="scroll"
      backgroundPosition="50% 50%"
      borderRadius={"1rem"}
      position="relative"
      flexDirection={"column"}
      cursor="pointer"
      _hover={{
        "& .card-study": {
          w: "100%",
          transition: "width 0.5s ease-in-out",
        },
      }}
    >
      <Box minH="40rem"></Box>
      <VStack
        w="90%"
        margin="0 auto"
        borderTopRadius={"1rem"}
        bg="white"
        textAlign={"center"}
        padding="3rem"
        className="card-study"
      >
        <Text fontSize={"2.2rem"} fontWeight="bold" color="#122c6c">
          {title}
        </Text>
        <Text fontSize={"1.6rem"}> {description}</Text>
      </VStack>
    </Flex>
  );
};

export default CaseStudies;
