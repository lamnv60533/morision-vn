import { Box, Grid, GridItem, Image, Stack, Text } from "@chakra-ui/react";
import CardService from "molecules/CardService";
import { useNavigate } from "react-router-dom";
import { services } from "utils/constants";

const OurServices = () => {
  const navigate = useNavigate();
  const handleNavigate = (id: string) => () => {
    navigate(`/services/${id}`);
  };
  return (
    <Box
      px={{ base: "2rem", md: "7rem" }}
      pt="2rem"
      pb="4rem"
      w={"100%"}
      // bg="var(--primary-bg-color)"
    >
      <Stack
        direction={{ md: "row", base: "column" }}
        spacing={"1rem"}
        justifyContent="left"
        alignItems={"left"}
        mb="4rem"
      >
        <Box w={{ md: "47%", base: "100%" }}>
          <Text fontSize={"1.3rem"} fontWeight="bold" color="rgb(246, 142, 19)">
            OUR SERVICES
          </Text>
          <Text variant={"header"} color="#122c6c">
            What We Can Do For You
          </Text>
        </Box>
      </Stack>

      <Grid
        templateColumns={{
          base: "repeat(2, 1fr)",
          md: "repeat(3, 1fr)",
        }}
        gap={{ base: 4, sm: 4, md: 6 }}
      >
        {services.map((el, index) => (
          <GridItem
            w="100%"
            key={"item" + String(index)}
            onClick={handleNavigate(el.id)}
          >
            <CardService
              title={el.title}
              icon={
                <Image
                  fit={"cover"}
                  src={el.img}
                  w="100%"
                  // h="100%"
                  h={{ md: "20rem", base: "15rem" }}
                />
              }
              imgWrapper={{
                w: "100%",
                h: "100%",
              }}
              h="100%"
              id={el.id}
              titleProps={{ minH: "unset" }}
              // description={el.descriptions}
              // unorderedList={el.unorderedList}
            />
          </GridItem>
        ))}
      </Grid>
    </Box>
  );
};

export default OurServices;
