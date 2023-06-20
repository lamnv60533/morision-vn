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
      boxShadow={
        isSelect
          ? "0px 3px 13px 0px var(--highlight-color)"
          : "0px 3px 13px 0px rgb(0 0 0 / 26%)"
      }
      padding="1rem"
      borderRadius={"5px"}
      cursor="pointer"
      transition="transform .2s"
      _hover={{
        transform: "scale(1.05)",
      }}
      onClick={onNavigate}
    >
      <Box
        w={"10rem"}
        h="10rem"
        display={"flex"}
        justifyContent="center"
        alignItems={"center"}
        {...rest}
      >
        <Image
          src={src}
          // zIndex={1}
          w="100%"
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
