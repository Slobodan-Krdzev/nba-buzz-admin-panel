"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Box, Button, Input, VStack, Text, Heading } from "@chakra-ui/react";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");
    if (email === "admin@example.com" && password === "password") {
      router.push("/");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="linear-gradient(to right, #ffd452, #544a7d)"
      w="full"
      h="200px"
    >
      <Box
        bg="white"
        p="8"
        rounded="md"
        shadow="md"
        w={{ base: "90%", sm: "400px" }}
      >

        <div className="flex justify-center items-center">
        <Image  src={'/nbaBuzzLogo.png'} alt="Logo" width={100} height={100} className=""/>

        </div>
        <VStack align="stretch">

          {error && <Text color="red.500">{error}</Text>}

          <Box>
            <Text mb="1">Email</Text>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              padding={2}
            />
          </Box>

          <Box>
            <Text mb="1">Password</Text>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              padding={2}
            />
          </Box>

          <Button
            colorScheme="blue"
            variant={"solid"}
            bg={"#C39F3F"}
            color={"white"}
            onClick={handleLogin}
            marginTop={3}
          >
            Login
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}
