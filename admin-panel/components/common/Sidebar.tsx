"use client";

import { VStack, Box, Text, Link } from "@chakra-ui/react";
import NextLink from "next/link";

const links = [
  { name: "Dashboard", path: "/" },
  { name: "Products", path: "/products" },
  { name: "Orders", path: "/orders" },
  { name: "Users", path: "/users" },
  { name: "Newsletter", path: "/newsletter" },
];

export default function Sidebar() {
  return (
    <Box w="64" bg="white" p="4" shadow="md" minH="100vh">
      <Text fontSize="2xl" fontWeight="bold" mb="6">
        Admin
      </Text>
      <VStack align="start" >
        {links.map((link) => (
          <Link as={NextLink} key={link.path} href={link.path} p="2" rounded="md" _hover={{ bg: "gray.100" }}>
            {link.name}
          </Link>
        ))}
      </VStack>
    </Box>
  );
}
