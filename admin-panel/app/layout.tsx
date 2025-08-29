'use client'
import "./globals.css";
import { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { ChakraProvider, Box, Flex } from "@chakra-ui/react";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Navbar";
import { Provider } from "../components/ui/provider";
import { usePathname } from "next/navigation";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Do not show Sidebar/Header on login page
  const hideLayout = pathname === "/login";

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider>
          {hideLayout ? (
            <Box>{children}</Box>
          ) : (
            <Flex minH="100vh">
              <Sidebar />
              <Box flex="1" display="flex" flexDirection="column">
                <Header />
                <Box flex="1" p="6" bg="gray.50">
                  {children}
                </Box>
              </Box>
            </Flex>
          )}
        </Provider>
      </body>
    </html>
  );
}
