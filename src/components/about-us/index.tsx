import {
  Avatar,
  Box,
  HStack,
  Link,
  ListItem,
  Text,
  UnorderedList,
  VStack,
} from "@chakra-ui/react";
import { routes } from "utils/routes";

const AboutUs = () => {
  return (
    <Box
      // bg="var(--primary-bg-color)"
      w={"100%"}
      px={{ base: "2rem", md: "7rem" }}
      pt="2rem"
      pb="4rem"
      id={routes.AboutUs}
    >
      <VStack px="2rem" alignItems={"flex-start"} spacing="2rem" w={"100%"}>
        <Text variant={"header"} color="#122c6c">
          About us
        </Text>

        <Text as="span" variant={"description"}>
          <Text fontWeight={"bold"} as="span" color="#122c6c">
            H&Q Advisory Limited
          </Text>{" "}
          was founded by a number of rich experienced business advisors on
          corporate finance, auditing and management; providing strategic
          corporate finance, financial advisory services, M&A, Due diligence,
          accounting and tax advisory to all economic organizations in various
          sectors on a national scale.
        </Text>
        <Text as="span" variant={"description"}>
          We are an{" "}
          <Text fontWeight={"bold"} as="span" color="#122c6c">
            Independent Member of Morison Global
          </Text>
          , a leading international association of high-quality professional
          services firms. Underpinned by its values, Morison Global collaborates
          to serve the cross-border accounting, auditing, tax and consulting
          needs of its members’ clients
        </Text>
        <Text variant={"description"} as="span">
          For more:{" "}
          <Link href="https://www.morisonglobal.com/" color="#122c6c">
            https://www.morisonglobal.com/
          </Link>
        </Text>
        <Text as="span" variant={"description"}>
          We were accredited to be a{" "}
          <Text fontWeight={"bold"} as="span" color="#122c6c">
            Strategic Alliance of Avista Advisory Group (“Avista Advisory”)
          </Text>{" "}
          in Vietnam. Avista Advisory is a boutique Investment Banking advisory
          firm, which over the last two decades has established itself as a
          well-entrenched and proven franchise across India & Southeast Asia.
          Avista Advisory has successfully combined their deep domain expertise,
          understanding of business and cultural dynamics and their robust
          network of financial sponsors and corporates to execute even the most
          complex M&A, Restructuring and Private Finance transactions.
        </Text>
        <Text variant={"description"} as="span">
          For more:{" "}
          <Link href="https://avistaadvisory.com/" color="#122c6c">
            https://avistaadvisory.com/
          </Link>
        </Text>
      </VStack>

      <VStack
        pt={{ base: "2rem", md: "7rem" }}
        px="2rem"
        alignItems={"flex-start"}
        spacing="4rem"
        w={"100%"}
        id={routes.AboutTeam}
      >
        <Text variant={"header"} color="#122c6c">
          Our Team of Professionals
        </Text>

        <HStack w="100%" alignItems={"flex-start"} spacing="2rem">
          <Avatar w="30%" h="30%" src="/img/senior-traveler-suluf4p.jpeg" />
          <VStack
            alignItems={"flex-start"}
            spacing="1.5rem"
            maxW={{ base: "70%", md: "60%" }}
          >
            <Text variant="description" fontWeight="bold" color="#122c6c">
              Hoang Nguyen (King)
            </Text>
            <Text variant="description">Chairman, MIntA (Australia), CPA</Text>
            <Text variant="description">
              Mr. King Nguyen has over 22 years of experience in the profession
              of strategic corporate finance and auditing. He derives great
              satisfaction from helping clients establish investment and
              financial objectives.
            </Text>
            <Text variant="description">
              His selected job-done are as follows:
            </Text>
            <UnorderedList fontSize={{ base: "1.6rem", md: "2rem" }} ml="3rem">
              <ListItem>
                Advisory on 5 real estate projects owned by Vina Capital (period
                from 2015-2020).
              </ListItem>
              <ListItem>
                Assisted Ibus B.V Group in the sale of its assets in Vietnam to
                Minor International in 2013. The assets are now (1) Anantara Hoi
                An Resort (formerly Life Heritage Resort Hoi An), (2) Anantara
                Quy Nhon Villas (formerly Life Wellness Resort Quy Nhon).
              </ListItem>
            </UnorderedList>
          </VStack>
        </HStack>
        <HStack
          w="100%"
          flexDirection={"row-reverse"}
          alignItems={"flex-start"}
          spacing="2rem"
        >
          <Avatar w="30%" h="30%" src="/img/senior-traveler-suluf4p.jpeg" />
          <VStack alignItems={"flex-start"} spacing="1.5rem">
            <Text variant="description" fontWeight="bold" color="#122c6c">
              Minh Nguyen
            </Text>
            <Text variant="description">Managing Partner, MBA</Text>
            <Text variant="description">
              Mr. Minh has over 16 years of experience in the profession of
              corporate finance, financial advisory, tax and accounting
              advisory. Mr. Minh's extensive experience affords him the ability
              to assist the clients in the area of maximizing tax benefits and
              minimizing clients’ tax obligation. He also concentrates on
              finance management and M&A processes.
            </Text>
            <Text variant="description">
              The typical clients he has engaged in tax and finance services
              include the investments of VinaCapital Group (Dai Phuoc Lotus
              projects, Phu Hoi City projects, Vinacapital Hoi An Resort), DHL
              Global Vietnam Corporation, Anantara Resorts Group (formerly Life
              Resorts Group), Fusion Maia Resort, Urban Station Coffee, Ut Ut
              Restaurant and over 30 other entities.
            </Text>
          </VStack>
        </HStack>
        <HStack w="100%" alignItems={"flex-start"} spacing="2rem">
          <Avatar w="30%" h="30%" src="/img/senior-traveler-suluf4p.jpeg" />
          <VStack alignItems={"flex-start"} spacing="1.5rem">
            <Text variant="description" fontWeight="bold" color="#122c6c">
              Hung Dang
            </Text>
            <Text variant="description">Partner, MBA</Text>
            <Text variant="description">
              Mr. Hung has over 15 years of experience in financial services
              with experience across due diligence, strategic corporate finance,
              M&A, financial restructuring and business advisory.
            </Text>
            <Text variant="description">
              Mr. Hung has been the CFO and member of the Board of Directors of
              our clients. He is able to be involved in strategic structure in
              capital and fund raising to meet their financial and business
              goals.
            </Text>
            <Text variant="description">
              Mr. Hung has been working closely with the investors and financial
              sponsors so that he is able to understand their interests in the
              relevant industries and to help our client’s earn the valuable
              investment and funding.{" "}
            </Text>
          </VStack>
        </HStack>
        <HStack
          w="100%"
          alignItems={"flex-start"}
          spacing="2rem"
          flexDirection={"row-reverse"}
        >
          <Avatar w="30%" h="30%" src="/img/senior-traveler-suluf4p.jpeg" />
          <VStack alignItems={"flex-start"} spacing="1.5rem">
            <Text variant="description" fontWeight="bold" color="#122c6c">
              Van Luong
            </Text>
            <Text variant="description">Partner</Text>
          </VStack>
        </HStack>
        <HStack w="100%" alignItems={"flex-start"} spacing="2rem">
          <Avatar w="30%" h="30%" src="/img/senior-traveler-suluf4p.jpeg" />
          <VStack alignItems={"flex-start"} spacing="1.5rem">
            <Text variant="description" fontWeight="bold" color="#122c6c">
              Anh Tran
            </Text>
            <Text variant="description">Director</Text>
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
};

export default AboutUs;
