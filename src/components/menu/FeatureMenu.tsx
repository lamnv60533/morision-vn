import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Button,
  HStack,
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverTrigger,
  Text,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
import MenuCell from "components/menu/MenuCell";
import { FaCodepen } from "react-icons/fa";

const FeatureMenu = () => {
  return (
    <Popover placement="bottom" trigger="hover">
      <PopoverTrigger>
        <Button
          fontWeight="bold"
          padding="0 1.5rem"
          fontSize="1.4rem"
          _hover={{
            color: "#f68e13",
          }}
          display="flex"
          bg="transparent"
        >
          <HStack alignItems="center">
            <FaCodepen />
            <Text>FEATURES</Text> <ChevronDownIcon />
          </HStack>
        </Button>
      </PopoverTrigger>
      <PopoverContent w={"96rem"} h="45rem" p="0" m="0">
        <PopoverBody p="0" m="0">
          <Wrap padding={"2rem"} spacingX="1rem" spacingY={"4rem"}>
            <WrapItem>
              <MenuCell
                title="CORE FUTURE"
                items={[
                  { title: "Modern Design" },
                  { title: "Responsive Layout" },
                  { title: "Layout Builder" },
                ]}
              />
            </WrapItem>
            <WrapItem>
              <MenuCell
                title="Layout Builder"
                items={[
                  { title: "Advanced Layout Manager" },
                  { title: "Mega Menu Generator" },
                  { title: "Easy Drag & Drop" },
                ]}
              />
            </WrapItem>
            <WrapItem>
              <MenuCell
                title="Easy Customization"
                items={[
                  { title: "Advanced Typography Options" },
                  { title: "Custom 404 Page and Offline Page" },
                  { title: "Custom CSS/JS Code fields" },
                ]}
              />
            </WrapItem>
            <WrapItem>
              <MenuCell
                title="Powerful Features"
                items={[
                  { title: "Font Awesome" },
                  { title: "Bootstrap 4" },
                  { title: "Off-Canvas Menu" },
                ]}
              />
            </WrapItem>
            <WrapItem>
              <MenuCell title="Joomla Module" items={[]} />
            </WrapItem>
            <WrapItem>
              <MenuCell
                title="Latest Articles"
                items={[
                  {
                    title:
                      "Peter Thiel would likely make $5 billion IRA withdrawal in 2022 under House bill",
                  },
                  {
                    title:
                      "SpaceX’s Inspiration4 crew speaks from orbit, with return slated for Saturday",
                  },
                ]}
              />
            </WrapItem>
            <WrapItem>
              <MenuCell
                title="MegaMenu Options"
                items={[
                  {
                    title: "Styling Menus",
                  },
                  {
                    title: "Menu Animation",
                  },
                  {
                    title: "Drag & Drop Menu Builder",
                  },
                  {
                    title: "Styling Options",
                  },
                ]}
              />
            </WrapItem>
          </Wrap>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
};

export default FeatureMenu;
