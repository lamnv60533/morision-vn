import { Center, HStack, ImageProps, Text, VStack } from "@chakra-ui/react";

const ServiceInfo = ({
  icon,
  title,
  description,
  ...rest
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
} & ImageProps) => {
  return (
    <HStack w="100%" spacing={"1.5rem"}>
      <Center
        w="9rem"
        h="9rem"
        color="white"
        bgImage="/img/mask-2.png"
        backgroundPosition="center"
        backgroundSize="contain"
        backgroundRepeat="no-repeat"
      >
        {icon}
      </Center>
      <VStack alignItems={"flex-start"} flex={1}>
        <Text fontSize={"2.2rem"} fontWeight="bold" color="#122c6c">
          {title}
        </Text>
        <Text fontSize={"1.6rem"}> {description}</Text>
      </VStack>
    </HStack>
  );
};

export default ServiceInfo;
