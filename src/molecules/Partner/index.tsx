import { Box, BoxProps, Center, Image, ImageProps } from "@chakra-ui/react";

const Partner = ({
  src,
  isSelect,
  imgProps,
  partnerSite,
  ...rest
}: {
  src: string;
  imgProps?: ImageProps;
  isSelect?: boolean;
  partnerSite?: string;
} & BoxProps) => {
  const onNavigate = () => {
    if (partnerSite) {
      window.open(partnerSite, "_blank");
    }
  };
  return (
    <Center
      w="100%"
      // boxShadow={
      //   isSelect
      //     ? "0px 3px 13px 0px var(--highlight-color)"
      //     : "0px 3px 13px 0px rgb(0 0 0 / 26%)"
      // }
      h="100%"
      _hover={{
        boxShadow: isSelect
          ? "0px 3px 13px 0px var(--highlight-color)"
          : "0 20px 70px -10px rgba(8,40,85,.4)",
        transform: "scale(1.05)",
      }}
      padding="1rem"
      // borderRadius={"5px"}
      cursor="pointer"
      transition="transform .2s"
      onClick={onNavigate}
    >
      <Box
        w={"60%"}
        h="100%"
        display={"flex"}
        justifyContent="center"
        alignItems={"center"}
        {...rest}
      >
        <Image
          src={src}
          // zIndex={1}
          w="100%"
          fit={"cover"}
          {...imgProps}
          // filter={
          //   "brightness( 200% ) contrast( 80% ) saturate( 0% ) blur( 0px ) hue-rotate( 0deg )"
          // }
          // _hover={{
          //   filter: "unset",
          // }}
        />
      </Box>
    </Center>
  );
};

export default Partner;
