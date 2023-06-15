import { Box, Center, Image, Stack, Text, VStack } from "@chakra-ui/react";

const Intro = () => {
  return (
    <Box
      margin="0 auto"
      py="10rem"
      w="100%"
      px={{ base: "2rem", md: "7rem" }}
      position={"relative"}
    >
      <Stack direction={{ md: "row", base: "column" }} spacing={"1rem"}>
        <VStack alignItems={"flex-start"} spacing="2rem">
          <Text fontSize={"2rem"} fontWeight="bold" color="rgb(246, 142, 19)">
            WE'RE FINANCIAL ADVISORY SERVICES
          </Text>
          <Text
            fontSize={{ base: "5rem", md: "7rem" }}
            lineHeight="6.5rem"
            fontWeight="bold"
            color="var(--primary-text-color)"
          >
            H&Q
          </Text>
          <Text variant={"description"}>
            We are a professional firm providing Strategic Corporate Finance,
            Financial Advisory Services, M&A, Due Diligence, Accounting and Tax
            advisory to all economic organizations in various sectors on a
            national scale.
          </Text>
          <Text variant={"description"}>
            We are an Independent Member of Morison Global, a leading
            international association of high-quality professional services
            firms. Underpinned by its values, Morison Global collaborates to
            serve the cross-border accounting, auditing, tax and consulting
            needs of its members’ clients.
          </Text>
        </VStack>
        <Box
          bgImage={"url(/img/mask.png)"}
          bgRepeat="no-repeat"
          bgSize={"contain"}
          bgPosition="50% 50%"
          w="100%"
          height={"100%"}
          px={{ md: 0, base: "5rem" }}
        >
          <Box position="relative" zIndex={1} w="100%">
            <Box display={"inline-block"} position="relative" w="100%">
              <Center>
                <Image src="/img/slider-home.png" className="mask-image" />
              </Center>
            </Box>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default Intro;
