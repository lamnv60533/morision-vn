import {
  Box,
  Center,
  Flex,
  Image,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import BlogCard from "molecules/BlogCard";
import CardSummary from "molecules/CardSummary";
import CaseStudies from "molecules/CaseStudies";
import ServiceInfo from "molecules/ServiceInfo";
import UserComment from "molecules/UserComment";
import {
  FaAccusoft,
  FaAtlassian,
  FaBookReader,
  FaGlobeAfrica,
  FaHistory,
  FaHospitalUser,
  FaSteam,
} from "react-icons/fa";
const Template = () => {
  return (
    <>
      <Flex
        w={"100%"}
        minH="50rem"
        position={"relative"}
        bg="#fff"
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <Box
          w={{ base: "90%", md: "85%" }}
          padding="6rem 1rem"
          my="5rem"
          borderRadius={"1.5rem"}
          bg="#0a1b65"
          _before={{
            content: "''",
            position: "absolute",
            left: "0",
            top: "0",
            height: "100%",
            width: "100%",
            backgroundImage: "url(/img/background-2.png)",
            backgroundPosition: "0px 75%",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
            opacity: "0.08",
            borderRadius: "1rem",
            zIndex: "-1",
          }}
        >
          <Stack
            direction={{ md: "row", base: "column" }}
            justifyContent="space-between"
          >
            <CardSummary
              icon={<FaGlobeAfrica size="5rem" color="rgb(246, 142, 19)" />}
              startCount={500}
              step={1000}
              maxCount={1485}
              title="Trusted Clients"
            />
            <CardSummary
              icon={<FaHospitalUser size="5rem" color="rgb(246, 142, 19)" />}
              startCount={500}
              step={1000}
              maxCount={3455}
              title="Projects Completed"
            />
            <CardSummary
              icon={<FaHistory size="5rem" color="rgb(246, 142, 19)" />}
              startCount={500}
              step={1000}
              maxCount={25}
              title="Years Of Experience"
            />
            <CardSummary
              icon={<FaSteam size="5rem" color="rgb(246, 142, 19)" />}
              startCount={500}
              step={1000}
              maxCount={75}
              title="Professional Team"
            />
          </Stack>
        </Box>
        {/* Services */}

        {/* WHY CHOOSE US */}
        <Box py="9rem" w={{ base: "100%", md: "85%" }}>
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="center"
            alignItems={"center"}
          >
            <VStack px="2rem" alignItems={"flex-start"} spacing="2rem">
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                WHY CHOOSE US
              </Text>
              <Text variant={"header"} color="#122c6c">
                We Are The Best Solution For Your Tax Services
              </Text>
              <Text variant={"title"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text>
              <VStack spacing={"3rem"}>
                <ServiceInfo
                  icon={<FaAccusoft size={"3.5rem"} />}
                  title="Professional Team"
                  description=""
                />
                <ServiceInfo
                  icon={<FaAtlassian size={"3.5rem"} />}
                  title="High Savings Potential"
                  description=""
                />
                <ServiceInfo
                  icon={<FaBookReader size={"3.5rem"} />}
                  title="24/7 Customer Support"
                  description=""
                />
              </VStack>
            </VStack>
            <Center w="100%" height={"100%"} p="1rem">
              <Image src="/img/choose-img.png" />
            </Center>
          </Stack>
        </Box>
      </Flex>
      {/* CASE STUDIES */}
      <Flex
        w={"100"}
        position={"relative"}
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <Box pt="9rem" w={{ base: "100%", md: "85%" }}>
          <Flex
            px="2rem"
            alignItems={"center"}
            color="white"
            flexDirection={"column"}
            textAlign="center"
          >
            <Text
              fontSize={"1.3rem"}
              fontWeight="bold"
              color="rgb(246, 142, 19)"
            >
              CASE STUDIES
            </Text>
            <Text variant={"header"} my="2rem">
              Let’s See Our Latest Project
            </Text>
            <Text variant={"title"}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna
            </Text>
          </Flex>
          <Stack
            direction={{ base: "column", md: "row" }}
            w="100%"
            spacing={"2rem"}
            justifyContent={"space-between"}
            px={{ md: 0, base: "2rem" }}
            mt="2rem"
          >
            <CaseStudies
              title="Permissive Tax Planning"
              description="Lorem ipsum dolor sit amet"
              imgSrc="/img/h6-g2.jpeg"
            />
            <CaseStudies
              title="Permissive Tax Planning"
              description="Lorem ipsum dolor sit amet"
              imgSrc="/img/h6-g5.jpeg"
            />
            <CaseStudies
              title="Permissive Tax Planning"
              description="Lorem ipsum dolor sit amet"
              imgSrc="/img/h6-g3.jpeg"
            />
            <CaseStudies
              title="Permissive Tax Planning"
              description="Lorem ipsum dolor sit amet"
              imgSrc="/img/h6-g6.jpeg"
            />
          </Stack>
        </Box>
      </Flex>

      {/* TESTIMONIALS */}
      <Flex
        w={"100"}
        position={"relative"}
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <Box pt="9rem" w={{ base: "100%", md: "85%" }}>
          <Flex
            px="2rem"
            alignItems={"center"}
            color="white"
            flexDirection={"column"}
            textAlign="center"
          >
            <Text
              fontSize={"1.3rem"}
              fontWeight="bold"
              color="rgb(246, 142, 19)"
            >
              TESTIMONIALS
            </Text>
            <Text variant={"header"} my="2rem">
              What They Say About Us
            </Text>
            <Text variant={"title"}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
          </Flex>
          <Stack
            direction={{ base: "column", md: "row" }}
            w="100%"
            spacing={"3rem"}
            justifyContent={"space-between"}
            my="5rem"
            px={{ base: "2rem", md: 0 }}
          >
            <UserComment
              name="John Doe"
              position="CE0"
              imgSrc="/img/user-1.jpeg"
              message=""
            />
            <UserComment
              name="Myla Mcmanus"
              position="Designer"
              imgSrc="/img/user-1.jpeg"
              message=""
            />
            <UserComment
              name="Beverley Allan"
              position="Manager"
              imgSrc="/img/user-1.jpeg"
              message=""
            />
          </Stack>
        </Box>
      </Flex>

      {/* OUR BLOG */}
      <Flex
        w={"100"}
        position={"relative"}
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
        bg="white"
      >
        <Box py="9rem" w={{ base: "100%", md: "85%" }}>
          <Flex
            px="2rem"
            alignItems={"center"}
            color="white"
            flexDirection={"column"}
            textAlign="center"
          >
            <Text
              fontSize={"1.3rem"}
              fontWeight="bold"
              color="rgb(246, 142, 19)"
            >
              OUR BLOG
            </Text>
            <Text variant={"header"} my="2rem" color="#122c6c">
              Latest Blog & Articles
            </Text>
            <Text variant={"title"} color="black">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Text>
          </Flex>
          <Stack
            direction={{ base: "column", md: "row" }}
            w="100%"
            spacing={"3rem"}
            justifyContent={"space-between"}
            mt="5rem"
            px={{ base: "2rem", md: 0 }}
          >
            <BlogCard
              title="Peter Thiel Would Likely Make $5 Billion IRA Withdrawal In 2022 Under House Bill"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi volutpat gravida lectus, at..."
              imgSrc="/img/blog-post-11.jpeg"
            />
            <BlogCard
              title="SpaceX’s Inspiration4 Crew Speaks From Orbit, With Return Slated For Saturday"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi volutpat gravida lectus, at..."
              imgSrc="/img/blog-post-05.jpeg"
            />
            <BlogCard
              title="Dr. Eric Topol Says More Americans Will Eventually Need A Covid Vaccine Booster"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi volutpat gravida lectus, at..."
              imgSrc="/img/blog-post-04.jpeg"
            />
          </Stack>
        </Box>
      </Flex>
    </>
  );
};
export default Template;

// <VStack
//   w={"100%"}
//   minW={{ base: "20rem", md: "30rem" }}
//   h={{ base: "30rem", md: "40rem" }}
//   bg="white"
//   boxShadow={"0 20px 70px -10px rgba(8,40,85,.4)"}
//   color="var(--blue-color)"
//   position="relative"
//   alignItems="flex-start"
//   borderTopRadius={"7rem"}
//   borderBottomRadius="1.5rem"
//   border="3px solid var(--orange-color)"
// >
//   <Box
//     position={"absolute"}
//     h={{ base: "20rem", md: "30rem" }}
//     w={{ base: "20rem", md: "30rem" }}
//     top="0%"
//     transform={"translateY(-50%)"}
//   >
//     <Avatar
//       h={{ base: "20rem", md: "30rem" }}
//       w={{ base: "20rem", md: "30rem" }}
//       src={src}
//       border="2px solid black"
//     />
//   </Box>

//   <Flex
//     flexDirection={"column"}
//     padding="2rem"
//     boxSizing="border-box"
//     flex={1}
//     w={{ base: "20rem", md: "30rem" }}
//     pt="20rem"
//     justifyContent={"center"}
//   >
//     <Text
//       variant="title"
//       color="var(--blue-color)"
//       fontWeight={"bold"}
//       className="service-title"
//       textAlign={"center"}
//     >
//       {name}
//     </Text>

//     <Text variant={"sub"} flex={1} py="1rem" textAlign={"center"}>
//       {position}
//     </Text>
//   </Flex>
// </VStack>
