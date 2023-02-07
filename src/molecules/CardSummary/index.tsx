import { Box, FlexProps, Text, TextProps, VStack } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";

const CardSummary = ({
  title,
  icon,
  titleProps,
  startCount = 0,
  maxCount = 1,
  step = 1,
  ...rest
}: {
  title?: string;
  titleProps?: TextProps;
  icon: React.ReactNode;
  startCount?: number;
  maxCount?: number;
  step?: number;
} & FlexProps) => {
  const [count, setCount] = useState<number>(startCount);
  useEffect(() => {
    const timeout = setTimeout(() => {
      const val = count + step;
      if (val < maxCount) {
        setCount(val);
        return;
      }
      clearTimeout(timeout);
      setCount(maxCount);
    }, 100);
  }, [startCount, maxCount, step, count]);
  return (
    <VStack w="100%" color="white" spacing={"0rem"} justifyContent="center">
      <Box w="5rem" h="5rem">
        {icon}
      </Box>
      <Text minH={"6rem"} fontSize={"7rem"} color="white" fontWeight={"bold"}>
        {count}+
      </Text>
      <Text fontSize={"1.9rem"} color="#b2b8d3">
        {title}
      </Text>
    </VStack>
  );
};

export default CardSummary;
