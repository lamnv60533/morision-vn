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
        py="10rem"
        w={{ base: "100%", md: "85%" }}
        position={"relative"}
        px={{ base: "2rem", md: "0" }}
      >
        <Stack direction={{ md: "row", base: "column" }} spacing={"1rem"}>
          <VStack alignItems={"flex-start"} spacing="2rem" color="white">
            <Text fontSize={"2rem"} fontWeight="bold" color="rgb(246, 142, 19)">
              WE'RE FINANCIAL ADVISORY SERVICES
            </Text>
            <Text
              fontSize={{ base: "5rem", md: "7rem" }}
              lineHeight="6.5rem"
              fontWeight="bold"
            >
              H&Q Advisory Limited
            </Text>
            <Text fontSize={{ base: "1.3rem", md: "2rem" }}>
              H&Q Advisory Limited was founded by a number of rich experienced
              business advisors on finance, auditing and accounting, taxation
              and management; providing accounting, business, financial, tax
              advisory services, M&A and Due diligence to all economic
              organizations in various sectors on a national scale.
            </Text>
            <Button
              variant={"btnContact"}
              fontSize="1.3rem"
              px="3rem"
              letterSpacing={"0.2rem"}
              _hover={{}}
            >
              CONTACT US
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
          w={{ base: "100%", md: "85%" }}
          h="fit-content"
          mt="-6rem"
          bg="transparent"
          px={{ base: "2rem", md: 0 }}
        >
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"2rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="FINANCIAL ADVISORY SERVICES"
              icon={<FaAccusoft size={"4.5rem"} />}
              description={[
                "Planning financial budget, implementing and monitoring the financial activities;",
                " Recurrently analyzing the financial status to verify any strength and weakness;",
                "Researching and raising the capital from investors.",
              ]}
            />
            <CardService
              title="TAXATION SERVICES"
              icon={<FaChartBar size={"4.5rem"} />} //
              description={[
                "Assist in preparations and documentations on transfer pricing reports required by the local authorities;",
                "Advice on the direct and indirect tax implications for current and proposed transactions;",
                "Value added tax, corporate income tax and personal income tax planning, computation and filing;",
                "Plan for tax minimization as well as tax effective business structuring;",
                "Preparation and lodging of submissions by industry;",
                "Liaison with and representations to tax authorities;",
                "Provision of tax and compliance requirements.",
              ]}
            />
            <CardService
              title="Highly Dedicated Worker"
              icon={<FaHandshake size={"4.5rem"} />}
              description={[
                "Design and implementation of accounting system to meet the Company’s management requirements, specific international requirements of overseas holding company and in accordance with Vietnamese Accounting System and Standards;",
                "Compilation of monthly/quarterly or annually financial statements;",
                "International and Vietnamese accounting advice and assistance.",
              ]}
            />
          </Stack>
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"2rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="PAYROLL SERVICES"
              icon={<FaAccusoft size={"4.5rem"} />}
              description={[
                "Prepare and submit initial declaration to the Social Insurance Department;",
                "Prepare and calculate monthly payroll for the Company’s staff;",
                "Prepare monthly social insurance and health insurance declaration and advise you on the obligation to pay to the Social Insurance Department;",
                "Other legal matters on the labor of the Company.",
              ]}
            />
            <CardService
              title="BUSINESS START UP SERVICES"
              icon={<FaChartBar size={"4.5rem"} />}
              description={[
                "Assisting in deciding the framework through which you have to start-up your business;",
                "Assisting in registration of Limited Liability Companies or Joint Stock Companies;",
                "Assist in registration of Partnership firms.",
              ]}
            />
            <CardService
              title="DUE DILIGENCE"
              icon={<FaHandshake size={"4.5rem"} />}
              description={[
                "Special comprehensive or limited review of financial and tax requirements of the Investor, in order to serve the process of investment, acquisition and merger of enterprises;",
                "Financial due diligence including analyzing internal control procedures for accounting and financial reporting systems to provide investors with a certain degree of confidence in the financial reports of the business.",
              ]}
            />
          </Stack>
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"2rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="AUDIT SERVICE"
              icon={<FaAccusoft size={"4.5rem"} />}
              description={[
                "Statutory and group financial statement audits;",
                "Review engagements and special purpose audits;",
                "Diagnostic studies;",
                "Internal audit;",
                "Construction audits.",
              ]}
            />

            <CardService
              title="RISK ADVISORY SERVICES"
              icon={<FaChartBar size={"4.5rem"} />}
              description={[
                "Internal audit advisory services on identifying better management practices and implementing effective controls and compliance processes;",
              ]}
            />
            <Box w="100%" p={{ md: "5rem 3rem", base: 0 }} />
          </Stack>
        </Box>

        <Box pt={{ base: "2rem", md: "9rem" }} w={{ base: "100%", md: "85%" }}>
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
              <Text variant={"header"} color="#122c6c">
                We Have 20+ Years Of Experience In Accounting & Tax Service
              </Text>
              <Text variant={"description"}>
                We commit to aligning all H&Q’s relevant resources to meet the
                Company’s needs. The service team understands the industry in
                which the Company operates and the requirements of being a fast
                growing company. All of our local teams have a strong practical
                knowledge of auditing, accounting and taxation.
              </Text>
              {/* <Text
                fontSize={"1.6rem"}
                p="3rem 16rem 3rem 4rem"
                borderRadius={"0.5rem"}
                borderLeft="0.5rem solid rgb(246, 142, 19)"
              >
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua
                Utenimad minim veniam, quis nostrud exercitation dolore magna
              </Text> */}
              <HStack w="100%">
                <Avatar size="2xl" src="/img/senior-traveler-suluf4p.jpeg" />
                <VStack alignItems={"flex-start"}>
                  <Text fontSize={"1.7rem"} fontWeight="bold" color="#122c6c">
                    Mr. Nguyen Huy Hoang
                  </Text>
                  <Text fontSize={"1.5rem"}>
                    Partner, MIntA (Australia), CPA
                  </Text>
                </VStack>
              </HStack>
              <HStack w="100%">
                <Avatar size="2xl" src="/img/senior-traveler-suluf4p.jpeg" />
                <VStack alignItems={"flex-start"}>
                  <Text fontSize={"1.7rem"} fontWeight="bold" color="#122c6c">
                    Mr. Huynh Phat An
                  </Text>
                  <Text fontSize={"1.5rem"}>Partner, CPA</Text>
                </VStack>
              </HStack>
              <HStack w="100%">
                <Avatar size="2xl" src="/img/senior-traveler-suluf4p.jpeg" />
                <VStack alignItems={"flex-start"}>
                  <Text fontSize={"1.7rem"} fontWeight="bold" color="#122c6c">
                    Mr. Nguyen Le Hoang Minh
                  </Text>
                  <Text fontSize={"1.5rem"}>Partner, MBA</Text>
                </VStack>
              </HStack>
              <HStack w="100%">
                <Avatar size="2xl" src="/img/senior-traveler-suluf4p.jpeg" />
                <VStack alignItems={"flex-start"}>
                  <Text fontSize={"1.7rem"} fontWeight="bold" color="#122c6c">
                    Mr. Dang Tran Hung
                  </Text>
                  <Text fontSize={"1.5rem"}>Partner, MBA</Text>
                </VStack>
              </HStack>
            </VStack>
          </Stack>
        </Box>

        {/* Partner */}
        <Box w={{ base: "100%", md: "85%" }} pt="4rem" pb="2rem">
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="left"
            alignItems={"left"}
          >
            <Box px={{ base: "2rem", md: 0 }}>
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                REFERENCES
              </Text>
              <Text variant={"header"} fontWeight="bold" color="#122c6c">
                Our Client
              </Text>
            </Box>
          </Stack>
          <Stack
            direction={{ md: "row", base: "column" }}
            justifyContent="space-between"
          >
            <Partner src="https://2.bp.blogspot.com/-Qpa0dc6pCWY/WvLacYACSsI/AAAAAAAADBk/7x6lAeLnp2Mi2J923WDIYjllpy2JTZaDgCPcBGAYYCw/s320/11.jpg" />
            <Partner src="https://3.bp.blogspot.com/-SCFUD6FK3r0/WvLajOzU2nI/AAAAAAAADBY/EZ1RGwTVlaUS00oUFgvAxbLDAbN1NhwSwCPcBGAYYCw/s320/21.jpg" />
            <Partner src="https://2.bp.blogspot.com/-6LzvmAzk3ow/WvLakprZDwI/AAAAAAAADBk/Pt46gZF5y0EEJPDNqYviVoU6Ir5WlxWFgCPcBGAYYCw/s320/22.jpg" />
            <Partner src="https://1.bp.blogspot.com/-ImE9puF3XE0/XNJ60gNeC_I/AAAAAAAADWU/yLmqegbUubsk-zyYh5fyxMLu5P4KDucZACLcBGAs/s320/Logo%2BYan%2BNews.png" />
            <Partner src="https://1.bp.blogspot.com/--DOmx2NIwFg/WvwIO2a4jcI/AAAAAAAADC0/rzUTMvUMsR0AgpHINCPYlxT-ql5DAA08wCLcBGAs/s320/45.jpg" />
          </Stack>
        </Box>
        <Box w={{ base: "100%", md: "85%" }} py="0rem">
          <Stack
            direction={{ md: "row", base: "column" }}
            justifyContent="space-between"
          >
            <Partner src="https://4.bp.blogspot.com/-NcoXRRwIYRw/WvwGVgUJsyI/AAAAAAAADCY/eCNmhk7piL0LPTnDhl38ShLJMR4lx0YUgCLcBGAs/s320/42.jpg" />
            <Partner src="https://4.bp.blogspot.com/-bJ7cgRB7Sk0/WvLalApCwTI/AAAAAAAADBM/iGBTRJO9Hawg8oGX6-uFR_9ZH8sBF79GgCPcBGAYYCw/s320/24.jpg" />
            <Partner src="https://4.bp.blogspot.com/-akPXNRq5nBs/WvLawFC6Q4I/AAAAAAAADBk/Cb0vx13bG0QexGjbUdJbUfESln6pzp2HACPcBGAYYCw/s320/9.jpg" />
            <Partner src="https://4.bp.blogspot.com/-8Cb8b8aNDZA/WvwFpEMZbBI/AAAAAAAADCQ/ue-Jl1Kv7ec_htS4D__M5D9EZCeJ0X9KQCLcBGAs/s320/41.jpg" />
            <Partner src="https://4.bp.blogspot.com/-48lp4m7gU5o/WvwEJhQOuDI/AAAAAAAADB8/Lkx9G6K7zn0sFN_jduav2rIOUVgCKW3_wCLcBGAs/s320/39.jpg" />
          </Stack>
        </Box>
        {/* Client */}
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
        <Box pt="9rem" w={{ base: "90%", md: "85%" }}>
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="left"
            alignItems={"left"}
          >
            <Box w={{ md: "47%", base: "100%" }}>
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                OUR SERVICES
              </Text>
              <Text variant={"header"} color="#122c6c">
                What Service We Offer
              </Text>
            </Box>
            {/* <Stack
              spacing={"2rem"}
              direction={{ md: "row", base: "column" }}
              alignItems={"flex-end"}
            > */}
            {/* <Text fontSize={"1.6rem"}>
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
              </Button> */}
            {/* </Stack> */}
          </Stack>

          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"4rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="Finance"
              icon={<Image src="/img/digital-1.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
              }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />
            <CardService
              title="Business"
              icon={<Image src="/img/content.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
              }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />
            <CardService
              title="Accounting"
              icon={<Image src="/img/digital-product.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
              }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />
          </Stack>

          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={"4rem"}
            w="100%"
            py="2rem"
          >
            <CardService
              title="Taxation"
              icon={<Image src="/img/ppc.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
              }}
              titleProps={{ minH: "unset" }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />
            <CardService
              title="Management"
              icon={<Image src="/img/web.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
              }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              titleProps={{ minH: "unset" }}
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />

            <CardService
              title="Auditing"
              icon={<Image src="/img/syncrony.png" maxW="100%" />}
              imgWrapper={{
                w: { md: "15rem", base: "8rem" },
                h: { base: "auto", md: "12.5rem" },
                overflow: "hidden",
              }}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
              Utenimad minim veniam, quis nostrud exercitation dolore magna"
              _hover={{ boxShadow: "none", cursor: "pointer" }}
            />
          </Stack>
        </Box>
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
              <Text variant={"description"}>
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
            <Text variant={"description"}>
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

      {/* PRICING
       */}
      {/* <Flex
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
      </Flex> */}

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
            <Text variant={"description"}>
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
            <Text variant={"description"} color="black">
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

export default Home;
