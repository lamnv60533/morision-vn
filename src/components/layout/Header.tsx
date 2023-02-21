import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  Flex,
  HStack,
  Image,
  Link,
  MenuItem,
  Text,
} from "@chakra-ui/react";
import MenuListItem from "components/menu/MenuList";
import FeatureMenu from "components/menu/FeatureMenu";
import MenuDrawer from "components/menu/MenuDrawer";
import { FaConnectdevelop, FaRegUser } from "react-icons/fa";

const Header = ({ isFixed }: { isFixed?: boolean }) => {
  return (
    <Flex
      h="8rem"
      w="100%"
      justifyContent={"center"}
      position={isFixed ? "sticky" : "relative"}
      top={isFixed ? "0" : { md: "1.5rem", base: 0 }}
      bg={isFixed ? "#fff" : "transparent"}
      transition={"all 0.5s ease"}
      zIndex="10"
    >
      <Flex
        w={{ base: "100%", md: "85%" }}
        bg={"#fff"}
        h="8rem"
        justifyContent="space-between"
        alignItems={"center"}
      >
        <Box>
          <Image
            h="4.5rem"
            src="/img/logo-tax-1.png"
            marginLeft={"2rem"}
          ></Image>
        </Box>
        <HStack px="1.5rem" display={{ base: "none", md: "flex" }}>
          <Link variant={"overlay"} href="#">
            HOME
          </Link>
          <MenuListItem
            name={
              <>
                PAGES <ChevronDownIcon />
              </>
            }
          >
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                About us
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Services
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Our Projects
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Our Pricing
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Portforlio
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Gallery
              </Link>
            </MenuItem>
          </MenuListItem>
          <Link variant={"overlay"} href="#">
            BLOG
          </Link>
          <MenuListItem
            name={
              <HStack alignItems="center">
                <FaRegUser />
                <Text>USER</Text> <ChevronDownIcon />
              </HStack>
            }
          >
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Login
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Registration
              </Link>
            </MenuItem>
          </MenuListItem>

          <FeatureMenu />
          <Button variant={"btnContact"}>CONTACT</Button>
        </HStack>
        <MenuDrawer />
      </Flex>
    </Flex>
  );
};

export default Header;
