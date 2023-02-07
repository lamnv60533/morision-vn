import {
  Avatar,
  Box,
  Button,
  Center,
  Flex,
  HStack,
  Image,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import BlogCard from "molecules/BlogCard";
import CardPrincing from "molecules/CardPricing";
import CardService from "molecules/CardService";
import CardSummary from "molecules/CardSummary";
import CaseStudies from "molecules/CaseStudies";
import Partner from "molecules/Partner";
import ServiceInfo from "molecules/ServiceInfo";
import UserComment from "molecules/UserComment";
import {
  FaAccusoft,
  FaAtlassian,
  FaBookReader,
  FaChartBar,
  FaGlobeAfrica,
  FaHandshake,
  FaHistory,
  FaHospitalUser,
  FaSteam,
} from "react-icons/fa";

const Home = () => {
  return (
    <>
      <Box
        margin="0 auto"
        py="20rem"
        w={{ base: "100%", md: "85%" }}
        position={"relative"}
      >
        <Stack direction={{ md: "row", base: "column" }} spacing={"1rem"}>
          <VStack alignItems={"flex-start"} spacing="2rem" color="white">
            <Text
              fontSize={"1.3rem"}
              fontWeight="bold"
              color="rgb(246, 142, 19)"
            >
              WE'RE TAX CONSULTANT
            </Text>
            <Text fontSize={"5rem"} lineHeight="6.5rem" fontWeight="bold">
              Forward-Thinking Accounting & Tax Services.
            </Text>
            <Text fontSize={"1.6rem"}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna
            </Text>
            <Button
              variant={"btnContact"}
              fontSize="1.3rem"
              px="3rem"
              letterSpacing={"0.2rem"}
              _hover={{}}
            >
              GET START
            </Button>
          </VStack>
          <Box
            bgImage={"url(/img/mask.png)"}
            bgRepeat="no-repeat"
            bgSize={"contain"}
            bgPosition="50% 50%"
            w="100%"
            height={"100%"}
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

      <Flex
        w={"100"}
        minH="50rem"
        position={"relative"}
        bg="#fff"
        margin="0 auto"
        justifyContent={"center"}
        flexDirection="column"
        alignItems={"center"}
      >
        <Box
          w={{ base: "100%", md: "85%" }}
          h="fit-content"
          mt="-6rem"
          bg="transparent"
          px={{ base: "5rem", md: 0 }}
        >
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"2rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="Best Taxation Service"
              icon={<FaAccusoft color="rgb(246, 142, 19)" size={"4.5rem"} />}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <CardService
              title="Business Strategy & Growth"
              icon={<FaChartBar color="white" size={"4.5rem"} />}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
              bgImage={"linear-gradient(180deg, #fd7e14 0%, #fb3f3f 100%)"}
              color="white"
              titleProps={{ color: "white" }}
            />
            <CardService
              title="Highly Dedicated Worker"
              icon={<FaHandshake color="rgb(246, 142, 19)" size={"4.5rem"} />}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
          </Stack>
        </Box>

        <Box pt="9rem" w={{ base: "100%", md: "85%" }}>
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="center"
            alignItems={"center"}
          >
            <Center w="100%" height={"100%"} p="1rem">
              <Image src="/img/about-img.png" />
            </Center>
            <VStack px="2rem" alignItems={"flex-start"} spacing="2rem">
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                ABOUT US
              </Text>
              <Text fontSize={"3.8rem"} fontWeight="bold" color="#122c6c">
                We Have 20+ Years Of Experience In Accounting & Tax Service
              </Text>
              <Text fontSize={"1.6rem"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text>
              <Text
                fontSize={"1.6rem"}
                p="3rem 16rem 3rem 4rem"
                borderRadius={"0.5rem"}
                borderLeft="0.5rem solid rgb(246, 142, 19)"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text>
              <HStack w="100%" justifyContent={"space-between"}>
                <HStack w="50%">
                  <Avatar size="2xl" src="/img/senior-traveler-suluf4p.jpeg" />
                  <VStack alignItems={"flex-start"}>
                    <Text fontSize={"1.7rem"} fontWeight="bold" color="#122c6c">
                      John Doe
                    </Text>
                    <Text fontSize={"1.5rem"}>CEO</Text>
                  </VStack>
                </HStack>
                <Box flex={1}>
                  <Button
                    variant={"btnContact"}
                    fontSize="1.3rem"
                    px="3rem"
                    letterSpacing={"0.2rem"}
                    _hover={{}}
                  >
                    GET START
                  </Button>
                </Box>
              </HStack>
            </VStack>
          </Stack>
        </Box>

        {/* Partner */}
        <Box w={{ base: "100%", md: "85%" }} py="9rem">
          <Stack
            direction={{ md: "row", base: "column" }}
            justifyContent="space-between"
          >
            <Partner src="/img/partner-1.png" />
            <Partner src="/img/partner-2.png" />
            <Partner src="/img/partner-3.png" />
            <Partner src="/img/partner-4.png" />
            <Partner src="/img/partner-5.png" />
          </Stack>
        </Box>
        {/* Client */}
        <Box
          w={{ base: "100%", md: "85%" }}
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
        <Box pt="9rem" w={{ base: "100%", md: "85%" }}>
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="center"
            alignItems={"center"}
          >
            <Box w={{ md: "47%", base: "100%" }}>
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                OUR SERVICES
              </Text>
              <Text fontSize={"3.8rem"} fontWeight="bold" color="#122c6c">
                What Service We Offer
              </Text>
            </Box>
            <Stack
              spacing={"2rem"}
              direction={{ md: "row", base: "column" }}
              alignItems={"flex-end"}
            >
              <Text fontSize={"1.6rem"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text>
              <Button
                variant={"btnContact"}
                fontSize="1.3rem"
                px="5rem"
                letterSpacing={"0.2rem"}
                maxW="15rem"
                _hover={{}}
              >
                ALL SERVICES
              </Button>
            </Stack>
          </Stack>

          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"4rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="Individual Tax"
              icon={<Image src="/img/digital-1.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <CardService
              title="Business Tax"
              icon={<Image src="/img/brand.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
              bgImage={"linear-gradient(180deg, #fd7e14 0%, #fb3f3f 100%)"}
              color="white"
              titleProps={{ color: "white", minH: "unset" }}
            />
            <CardService
              title="Accounting"
              icon={<Image src="/img/digital-product.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
          </Stack>

          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"4rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="Insurance Tax"
              icon={<Image src="/img/ppc.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <CardService
              title="Business Tax"
              icon={<Image src="/img/web.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
              titleProps={{ minH: "unset" }}
            />
            <CardService
              title="Incorporation"
              icon={<Image src="/img/content.png" maxW="100%" />}
              imgWrapper={{ w: "15rem", h: "auto" }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
          </Stack>
        </Box>
        {/* WHY CHOOSE US */}
        <Box pt="9rem" w={{ base: "100%", md: "85%" }}>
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
              <Text fontSize={"3.8rem"} fontWeight="bold" color="#122c6c">
                We Are The Best Solution For Your Tax Services
              </Text>
              <Text fontSize={"1.6rem"}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text>
              <VStack spacing={"3rem"}>
                <ServiceInfo
                  icon={<FaAccusoft size={"3.5rem"} />}
                  title="Professional Team"
                  description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
                />
                <ServiceInfo
                  icon={<FaAtlassian size={"3.5rem"} />}
                  title="High Savings Potential"
                  description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
                />
                <ServiceInfo
                  icon={<FaBookReader size={"3.5rem"} />}
                  title="24/7 Customer Support"
                  description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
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
            <Text fontSize={"3.8rem"} fontWeight="bold" my="2rem">
              Let’s See Our Latest Project
            </Text>
            <Text fontSize={"1.6rem"}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna
            </Text>
          </Flex>
          <Stack
            direction={"row"}
            w="100%"
            spacing={"2rem"}
            justifyContent={"space-between"}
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

      {/* PRICING
       */}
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
        <Box w={{ base: "100%", md: "85%" }} py="9rem">
          <Stack
            direction={"row"}
            w="100%"
            spacing={"0"}
            justifyContent={"space-between"}
          >
            <CardPrincing
              customContent={
                <Flex
                  flexDirection={"column"}
                  alignItems="flex-start"
                  color="black"
                >
                  <Text
                    fontSize={"1.3rem"}
                    fontWeight="bold"
                    color="rgb(246, 142, 19)"
                  >
                    PRICING
                  </Text>
                  <Text
                    fontSize={"3.8rem"}
                    fontWeight="bold"
                    color="#122c6c"
                    lineHeight={"4.5rem"}
                    py="2rem"
                  >
                    Choose The Best Pricing Plans
                  </Text>
                  <Text fontSize={"1.6rem"} mb="2rem">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua Utenimad minim veniam, quis nostrud exercitation
                    dolore magna
                  </Text>
                  <Button
                    variant={"btnContact"}
                    fontSize="1.3rem"
                    px="3rem"
                    letterSpacing={"0.2rem"}
                    w="100%"
                    _hover={{}}
                  >
                    ALL PRICING
                  </Button>
                </Flex>
              }
            />

            <CardPrincing
              title="CORPORATE"
              description="Lorem ipsum dolor sit amet"
              items={[
                "Social Media Marketing",
                "Free Platform Access",
                "Marketing Analysis",
                "24/7 Customer Support",
              ]}
              bgColor="#0a1b65"
              color="white"
              borderRadius={"1rem"}
              titleProps={{ color: "white" }}
            />
            <CardPrincing
              title="CORPORATE"
              description="Lorem ipsum dolor sit amet"
              items={[
                "Social Media Marketing",
                "Free Platform Access",
                "Marketing Analysis",
                "24/7 Customer Support",
              ]}
              boxShadow="0px 3px 15px 0px rgb(0 0 0 / 10%)"
            />
            <CardPrincing
              title="CORPORATE"
              description="Lorem ipsum dolor sit amet"
              items={[
                "Social Media Marketing",
                "Free Platform Access",
                "Marketing Analysis",
                "24/7 Customer Support",
              ]}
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
            <Text fontSize={"3.8rem"} fontWeight="bold" my="2rem">
              What They Say About Us
            </Text>
            <Text fontSize={"1.6rem"}>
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
          >
            <UserComment
              name="John Doe"
              position="CE0"
              imgSrc="/img/user-1.jpeg"
              message="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <UserComment
              name="Myla Mcmanus"
              position="Designer"
              imgSrc="/img/user-1.jpeg"
              message="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
            />
            <UserComment
              name="Beverley Allan"
              position="Manager"
              imgSrc="/img/user-1.jpeg"
              message="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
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
            <Text
              fontSize={"3.8rem"}
              fontWeight="bold"
              my="2rem"
              color="#122c6c"
            >
              Latest Blog & Articles
            </Text>
            <Text fontSize={"1.6rem"} color="black">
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

export default Home;
