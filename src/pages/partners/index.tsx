import {
  Box,
  Flex,
  Link,
  Stack,
  Tab,
  TabIndicator,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";

const OurPartners = () => {
  const partners = [
    {
      title: "Morison Global",
      img: "/img/partners/morison-logo.jpg",
      link: "https://www.morisonglobal.com/",
      description: [
        "Morison Global is a top-10 global Association of experienced, vetted and compatible firms across the globe, offering specialist depth and service breadth in strategically significant locations. It links professional services firms with talented and strategic peers across the globe by fostering authentic connections that add value and create impact.",
        "Morison Global’s members deliver services and advice across accounting, audit, and tax, while also offering practices specialising in management consulting, corporate finance, IT, and legal services. Membership of Morison Global allows independent firms to expand their reach, capacity, and bandwidth, as well as provide the support they need to achieve their ambitions.",
        "Morison Global is proud to have built a successful culture founded on real relationships between its member firms. Morison Global:",
        "• Is COLLABORATIVE, bringing people together who understand the context for professional services today, know the challenges and opportunities ahead, and who will share the journey as they build and grow.",
        "• Puts QUALITY AT THE HEART of the Association, recognising that by bringing strategic leaders and partners together, it can better support clients and drive success.",
        "• Values TRUST — between its firms and the trust of their clients. It strives to repay that trust by always looking to the horizon, investing in market intelligence and the scalable systems members need to plan, adapt and respond to changing conditions.",
        "Together these values create new opportunities for its members and clients – and helps them make their impact.",
        "Morison Global is an international Association of independently owned and operated professional firms. Professional services are provided by individual member firms. Morison Global does not provide professional services in its own right. No member firm has liability for the acts or omissions of any other member firm arising from its membership of Morison Global.",
      ],
    },
    {
      title: "Avista Advisory",
      img: "/img/partners/Avista-Logo.png",
      link: "https://avistaadvisory.com/",
      description: [
        "Avista Advisory is a boutique Investment Banking advisory firm, which over the last two decades has established itself as a well-entrenched and proven franchise across India & Southeast Asia. ",
        "Avista Advisory has successfully combined their deep domain expertise, understanding of business and cultural dynamics and their robust network of financial sponsors and corporates to execute even the most complex M&A, Restructuring and Private Finance transactions;",
        "Our teams in H&Q and Avista Advisory are together to have a strong track record and experience in commitments to bring profitable investment transactions and execution to Vietnam.",
      ],
      height: { base: "5rem", md: "9rem" },
    },
    {
      title: "FINE Auditing",
      img: "/img/partners/FINEAuditing.png",
      link: "https://www.fineaudit.vn/",
      description: [
        "FINE was incorporated as a limited liability professional services firm providing auditing, accounting, taxation and financial advisory services to economic organizations across all sectors.",
        "Leveraging deep professional expertise and an integrity-driven approach, FINE goes beyond service delivery to commit as a trusted strategic partner, supporting clients in achieving sustainable growth and long-term value creation.",
        "FINE’s mission is to deliver trusted, high-quality financial solutions that enable clients to make informed decisions, drive sustainable growth, and create long-term value. FINE’s operations are guided by three core values: Integrity - Fortunate - Everlasting.",
      ],
      height: { base: "7rem", md: "12rem" },
    },
    {
      title: "HP Advisory",
      img: "/img/partners/hpLogo.png",
      link: "https://www.hp-advisory.com/",
      description: [
        "HP Advisory Pte. Ltd. (“HP Advisory”) is a financial advisory firm in Singapore led by Mr. Paul Wan and Mr. Nguyen Huy Hoang (King Nguyen), with our mainly focus in Vietnam;",
        "We also owned and managing a local advisory firm in Vietnam - H&Q Advisory Company Limited (“H&Q Advisory”). H&Q Advisory was founded in November 2014 and is an Independent Member of Morison Global;",
        "Our teams in H&Q/HP Advisory are together to have a strong track record and experience in commitments to bring profitable investment transaction and execution to Vietnam.",
      ],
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
        <Box w={"100%"} px={{ base: "0rem", md: "7rem" }} pt="2rem" pb="4rem">
          <Stack
            direction={{ md: "row", base: "column" }}
            spacing={"1rem"}
            justifyContent="left"
            alignItems={"left"}
            py="4rem"
            px="1rem"
          >
            <Box px={{ base: "2rem", md: 0 }}>
              <Text
                variant={"header"}
                fontWeight="bold"
                color="#122c6c"
                position={"relative"}
                _before={{
                  content: "''",
                  position: "absolute",
                  left: "0",
                  bottom: "0",
                  top: "calc(100% + 10px)",
                  height: "0.5rem",
                  width: "10rem",
                  backgroundColor: "rgb(246, 142, 19) !important",
                }}
              >
                Our Partners
              </Text>
            </Box>
          </Stack>
          <Tabs isFitted variant="unstyled" mt="4rem">
            <TabList>
              {partners.map((item) => (
                <Tab>
                  <Box
                    backgroundImage={`url('${item.img}')`}
                    backgroundRepeat="no-repeat"
                    backgroundSize="contain"
                    backgroundAttachment="scroll"
                    backgroundPosition="50% 50%"
                    h={item.height ?? { base: "5rem", md: "10rem" }}
                    w={"80%"}
                    position={"relative"}
                  ></Box>
                </Tab>
              ))}
            </TabList>

            <TabIndicator
              mt="1.5px"
              height="0.5rem"
              bg="var(--orange-color)"
              borderRadius="1px"
            />
            <TabPanels>
              {partners.map((item) => (
                <TabPanel>
                  <VStack py="3rem" alignItems={"flex-start"} spacing="1.5rem">
                    <Box position={"relative"} w="100%" my="2rem">
                      <Box
                        w="100%"
                        h="1rem"
                        _before={{
                          content: "''",
                          display: "block",
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          width: "100%",
                          height: "4rem",
                          backgroundImage: "url('/img/dots-bg-repeat.png')",
                          backgroundRepeat: "repeat-x",
                          backgroundSize: "contain",
                        }}
                      ></Box>
                    </Box>
                    <VStack
                      alignItems={"flex-start"}
                      spacing="0"
                      borderLeft="0.5rem solid var(--orange-color)"
                      pl="1rem"
                      w="100%"
                      bg="rgb(237,242,247)"
                    >
                      <Text
                        color="var(--primary-text-color)"
                        fontWeight={"bold"}
                        textAlign="center"
                        variant="header"
                      >
                        {item.title}
                      </Text>
                      <Link
                        href={item.link}
                        target="_blank"
                        fontStyle="italic"
                        color="#122c6c"
                      >
                        <Text variant="description">{item.link}</Text>
                      </Link>
                    </VStack>

                    {item.description.map((el, _index) => (
                      <Text
                        variant={"description"}
                        color="black"
                        key={String(_index) + "des"}
                      >
                        {el}
                      </Text>
                    ))}
                  </VStack>
                </TabPanel>
              ))}
            </TabPanels>
          </Tabs>
        </Box>
      </Flex>
    </>
  );
};

export default OurPartners;
