import { Box, HStack, Stack, Text, VStack } from "@chakra-ui/react";

const Intro = () => {
  return (
    <Box
      margin="0 auto"
      py="5rem"
      pb="10rem"
      w="100%"
      px={{ base: "2rem", md: "7rem" }}
      position={"relative"}
      // _before={{
      //   content: "''",
      //   position: "absolute",
      //   left: "0",
      //   top: "50%",
      //   height: "50%",
      //   width: "100%",
      //   backgroundImage: "url(/img/background-3.jpeg)",
      //   backgroundPosition: "0px 75%",
      //   backgroundRepeat: "no-repeat",
      //   backgroundSize: "cover ",
      //   borderRadius: "1rem",
      //   zIndex: "-1",
      // }}
    >
      <Stack
        direction={{ md: "row", base: "column" }}
        w="100%"
        spacing={"1rem"}
      >
        <VStack alignItems={"flex-start"} spacing="2rem">
          <Text fontSize={"2rem"} fontWeight="bold" color="rgb(246, 142, 19)">
            WE'RE FINANCIAL ADVISORY SERVICES
          </Text>

          <Text
            fontSize={{ base: "3rem", md: "5rem" }}
            lineHeight="6.5rem"
            fontWeight="bold"
            color="var(--blue-color)"
            position={"relative"}
            _before={{
              content: "''",
              position: "absolute",
              left: "0",
              bottom: "0",
              top: "calc(100% + 10px)",
              height: "0.5rem",
              width: "80%",
              backgroundColor: "rgb(246, 142, 19) !important",
            }}
          >
            About us
          </Text>
          <HStack w="100%" position="relative" zIndex={1}>
            <VStack
              borderRadius={"1.5rem"}
              border="3px solid var(--orange-color)"
              alignItems={"flex-start"}
              spacing="2rem"
              mt="1rem"
              w="90%"
              bg="var(--white-color)"
              p="3rem"
            >
              <Text variant={"title"}>
                We are a professional firm providing Strategic Corporate
                Finance, Financial Advisory Services, M&A, Due Diligence,
                Accounting and Tax advisory to all economic organizations in
                various sectors on a national scale.
              </Text>
              <Text variant={"title"}>
                We are an Independent Member of Morison Global, a leading
                international association of high-quality professional services
                firms. Underpinned by its values, Morison Global collaborates to
                serve the cross-border accounting, auditing, tax and consulting
                needs of its members’ clients.
              </Text>
              <Text variant={"title"}>
                We were accredited to be a Strategic Alliance in Vietnam of
                Avista Advisory Group (“Avista Advisory”), a leading pan-Asian
                investment bank.
              </Text>
            </VStack>
            <Box
              w="20%"
              h="100%"
              bg="var(--blue-color)"
              position={"absolute"}
              top="-3rem"
              right="0rem"
              zIndex={-1}
            ></Box>
          </HStack>
        </VStack>
      </Stack>
    </Box>
  );
};

export default Intro;
