import { ChevronDownIcon } from "@chakra-ui/icons";
import {
  Box,
  Button,
  ButtonProps,
  Collapse,
  Divider,
  Link,
  StackProps,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";

interface Props {
  title?: string;
  items?: {
    title: string;
    url?: string;
    items?: {
      title: string;
      url?: string;
    }[];
  }[];
  listProps?: StackProps;
  buttonProps?: ButtonProps;
  onClickItem: (id?: string) => () => void;
}

const MenuCollapse = ({
  title,
  items,
  listProps,
  buttonProps,
  onClickItem,
}: Props) => {
  const { isOpen, onToggle } = useDisclosure();

  return (
    <>
      <Button variant={"btnCollapse"} onClick={onToggle} {...buttonProps}>
        {title}
        <ChevronDownIcon transform={isOpen ? "unset" : "rotate(-90deg)"} />
      </Button>
      <Collapse in={isOpen} animateOpacity>
        <VStack ml="1rem" divider={<Divider />} w="25rem" {...listProps}>
          {items?.map((el, index) => {
            if (el.items && el.items?.length > 0) {
              return (
                <MenuCollapse
                  key={String(index)}
                  title={el.title}
                  items={el.items ?? []}
                  listProps={{ w: `21rem` }}
                  onClickItem={onClickItem}
                />
              );
            }
            return (
              <Link
                variant={"linkItem"}
                href={`/#${el.url}`}
                opacity="0.7"
                w="100%"
                key={String(index)}
                onClick={onClickItem(el.url)}
              >
                {el.title}
              </Link>
            );
          })}
          <Box />
        </VStack>
      </Collapse>
    </>
  );
};

export default MenuCollapse;
