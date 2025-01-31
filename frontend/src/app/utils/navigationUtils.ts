import { useRouter } from "next/navigation";

export const useNavigateTo = () => {
  const router = useRouter();

  const navigateTo = (path: string) => {
    router.push(path);
  };

  return { navigateTo };
};
