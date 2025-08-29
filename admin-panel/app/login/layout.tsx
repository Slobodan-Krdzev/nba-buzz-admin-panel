import { ReactNode } from "react";
import { Box } from "@chakra-ui/react";
import { Provider } from "../../components/ui/provider";

export default function LoginLayout({ children }: { children: ReactNode }) {
  return (
    <Provider>
      <Box>{children}</Box>
    </Provider>
  );
}
