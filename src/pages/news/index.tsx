import { Box, Flex, Link, Stack, Text, VStack } from "@chakra-ui/react";

const News = () => {
  const news = [
    {
      header: (
        <>
          <Text fontWeight={"bold"} variant="description" as="span">
            H&Q Advisory officially become an Independent Member of{" "}
            <Link
              color="#122c6c"
              target="_blank"
              textDecoration={"underline"}
              href="https://www.linkedin.com/company/morison-global/"
            >
              {" "}
              Morison Global
            </Link>
            , a leading international association of high-quality professional
            services firms.
          </Text>
        </>
      ),
      link: "https://www.morisonglobal.com/news/morison-global-welcomes-vietnam-firm-h-q-audit-advisory",
    },
    {
      header: (
        <>
          <Text fontWeight={"bold"} variant="description" as="span">
            H&Q Advisory became a Strategic Alliance Partner with Avista
            Advisory, a leading pan-Asian investment bank.
          </Text>
        </>
      ),
      link: "https://www.linkedin.com/feed/update/urn:li:activity:6946094433268301825/",
    },
  ];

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
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="left"
            alignItems={"left"}
            my="4rem"
          >
            <Box px={{ base: "2rem", md: 0 }}>
              <Text variant={"header"} fontWeight="bold" color="#122c6c">
                News
              </Text>
            </Box>
          </Stack>

          {news.map((item) => (
            <VStack py="3rem" alignItems={"flex-start"} spacing="1.5rem">
              {item.header}
              <Link color="#122c6c" href={item.link}>
                <Text wordBreak={"break-all"} variant={"description"}>
                  {item.link}
                </Text>
              </Link>
            </VStack>
          ))}
        </Box>
      </Flex>
    </>
  );
};

export default News;
