import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Flex,
  HStack,
  Image,
  Link,
  MenuItem,
  Text,
} from "@chakra-ui/react";
import MenuListItem from "components/menu/MenuList";
// import FeatureMenu from "components/menu/FeatureMenu";
import MenuDrawer from "components/menu/MenuDrawer";
import { useLocation } from "react-router-dom";
import { MenuListPage } from "utils/constants";

const Header = ({ isFixed }: { isFixed?: boolean }) => {
  const onClickItem = (id?: string) => () => {
    const current = document.getElementById(id ?? "id");
    const container = document.getElementById("root-container");
    const { top } = current?.getBoundingClientRect() ?? { top: 0 };

    if (current && container)
      container.scrollTo({
        top: container?.scrollTop + top,
        behavior: "smooth",
      });
  };

  const location = useLocation();

  return (
    <Flex
      h="8rem"
      w="100%"
      justifyContent={"center"}
      position={isFixed ? "sticky" : "relative"}
      top={0}
      bg={isFixed ? "#fff" : "transparent"}
      transition={"all 0.5s ease"}
      zIndex="10"
      boxShadow={isFixed ? undefined : "0px 3px 13px 0px rgb(0 0 0 / 26%)"}
    >
      <Flex
        w={{ base: "100%", md: "85%" }}
        bg={"#fff"}
        h="8rem"
        justifyContent="space-between"
        alignItems={"center"}
        boxShadow={isFixed ? "0px 3px 13px 0px rgb(0 0 0 / 26%)" : undefined}
      >
        <Box>
          <Image
            h="4.5rem"
            src="/img/logo-tax-1.png"
            marginLeft={"2rem"}
          ></Image>
        </Box>
        <HStack px="1.5rem" display={{ base: "none", md: "flex" }}>
          {MenuListPage.map((el) => {
            if (el.items && el.items.length > 0)
              return (
                el.items &&
                el.items.length > 0 && (
                  <MenuListItem
                    key={el.title}
                    name={
                      <HStack alignItems={"center"}>
                        <Text>{el.title} </Text>
                        <ChevronDownIcon />
                      </HStack>
                    }
                  >
                    {el.items.map((sub) => (
                      <MenuItem>
                        <Link
                          key={`#${sub.url}`}
                          variant={"linkItem"}
                          href={`/#${sub.url}`}
                          onClick={onClickItem(sub.url)}
                        >
                          {sub.title}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuListItem>
                )
              );
            return (
              <Link
                key={el.title}
                variant={"overlay"}
                href={el.url}
                onClick={onClickItem(el.url)}
                color={
                  location.pathname === (el.url ?? "temp")
                    ? "var( --highlight-color)"
                    : "#252525"
                }
              >
                {el.title}
              </Link>
            );
          })}
          {/* <Link variant={"overlay"} href="#">
            HOME
          </Link>
          <MenuListItem
            name={
              <>
                About us <ChevronDownIcon />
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
                Our team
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

          <MenuListItem
            name={
              <HStack alignItems="center">
                <Text>Our services</Text> <ChevronDownIcon />
              </HStack>
            }
          >
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Corporate Finance
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Financial Advisory Services
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Taxation Services
              </Link>
            </MenuItem>
            <MenuItem>
              <Link variant={"linkItem"} href="#">
                Accountancy Services
              </Link>
            </MenuItem>
          </MenuListItem>
          <Link variant={"overlay"} href="#">
            BLOG
          </Link>
          <FeatureMenu />*/}
          {/* <Button variant={"btnContact"}>CONTACT</Button> */}
        </HStack>
        <MenuDrawer onClickItem={onClickItem} />
      </Flex>
    </Flex>
  );
};

export default Header;
