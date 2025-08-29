"use client";

import { Flex, Box, Text, Button } from "@chakra-ui/react";

export default function Header() {
  return (
    <Flex justify="space-between" align="center" p="4" bg="white" shadow="sm">
      <Text fontSize="lg" fontWeight="semibold">
        Admin Panel
      </Text>
      <Button colorScheme="red">Logout</Button>
    </Flex>
  );
}
