import { Center, Image, ImageProps } from "@chakra-ui/react";

const Partner = ({ src, ...rest }: { src: string } & ImageProps) => {
  return (
    <Center w="100%">
      <Image
        src={src}
        zIndex={1}
        w="50%"
        // filter={
        //   "brightness( 200% ) contrast( 80% ) saturate( 0% ) blur( 0px ) hue-rotate( 0deg )"
        // }
        // _hover={{
        //   filter: "unset",
        // }}
      />
    </Center>
  );
};

export default Partner;
