import {
  Box,
  Flex,
  Grid,
  GridItem,
  Link,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import Partner from "molecules/Partner";
import { useMemo, useState } from "react";

const OurPartners = () => {
  const [selected, setSelected] = useState(0);
  const onSelect = (index: number) => () => {
    setSelected(index);
  };
  const partners = [
    {
      title: "Morison Global",
      img: "/img/partners/morison.png",
      link: "https://www.morisonglobal.com/",
      description: [
        "Morison Global is a leading international association of high-quality, independently owned and managed professional services firms.",
        "Morison Global’s objective is to provide its members and their clients with comprehensive access to high-quality professional services in key markets around the world. Its global reputation brings trust and confidence to the markets in which it serves.",
        "Members provide core services of accounting, audit and tax and have capabilities in complementary services such as corporate finance, advisory, consulting and law",
        "Morison Global’s firms are leaders in their professional communities. They aim to constantly improve their firms and strengthen their clients’ position. We are proud of our community’s culture: supportive, inclusive, professional and always friendly.",
        "With members in over 75 countries, Morison Global is truly international. From well-established market leaders in key economic centres to dynamic, young, forward-thinking firms in newly developed markets – Morison Global is a rich, diverse and dynamic community able to meet complex global client requirements.",
      ],
    },
    {
      title: "Avista Advisory",
      img: "/img/partners/avista.png",
      link: "https://avistaadvisory.com/",
      description: [
        "Avista Advisory is a boutique Investment Banking advisory firm, which over the last two decades has established itself as a well-entrenched and proven franchise across India & Southeast Asia. ",
        "Avista Advisory has successfully combined their deep domain expertise, understanding of business and cultural dynamics and their robust network of financial sponsors and corporates to execute even the most complex M&A, Restructuring and Private Finance transactions;",
        "Our teams in H&Q and Avista Advisory are together to have a strong track record and experience in commitments to bring profitable investment transactions and execution to Vietnam.",
      ],
    },
    {
      title: "Viet & Co Auditing",
      img: "/img/partners/vietco.png",
      link: "http://vnco.com.vn",
      description: [
        "Viet & Co was incorporated as a privately-owned professional service firm providing accounting and auditing, consulting, and tax advisory services to all economic organizations in various sectors on a national scale.	",
        "Viet & Co was founded by several qualified auditors on finance, accounting, taxation, and management. Viet & Co have 2 partners, 5 directors and professional staff strength of about 35.",
        "Viet & Co has been an Independent Member of Morison Global since 2009.",
      ],
    },
  ];

  const detail = useMemo(() => {
    const item = partners[selected];
    return (
      <VStack py="3rem" alignItems={"flex-start"} spacing="1.5rem">
        <Text
          color="var(--primary-text-color)"
          fontWeight={"bold"}
          textAlign="center"
          variant="header"
        >
          {item.title}
        </Text>
        <Link href={item.link} color="#122c6c" pb="2rem">
          <Text variant="description">{item.link}</Text>
        </Link>
        {item.description.map((el, _index) => (
          <Text variant={"description"} key={String(_index) + "des"}>
            {el}
          </Text>
        ))}
      </VStack>
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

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
              <Text
                fontSize={"1.3rem"}
                fontWeight="bold"
                color="rgb(246, 142, 19)"
              >
                REFERENCES
              </Text>
              <Text variant={"header"} fontWeight="bold" color="#122c6c">
                Our Partners
              </Text>
            </Box>
          </Stack>

          <Grid
            templateColumns={{
              sm: "repeat(1, 1fr)",
              md: "repeat(3, 1fr)",
            }}
            gap={{ base: 4, sm: 4, md: 10 }}
          >
            {partners.map((el, index) => (
              <GridItem
                w="100%"
                cursor={"pointer"}
                key={String(index)}
                onClick={onSelect(index)}
              >
                <Partner
                  p="1rem"
                  w="100%"
                  h="12rem"
                  isSelect={index === selected}
                  overflow={"hidden"}
                  src={el.img}
                  imgProps={{
                    fit: "none",
                  }}
                />
              </GridItem>
            ))}
          </Grid>

          {detail}
        </Box>
      </Flex>
    </>
  );
};

export default OurPartners;
