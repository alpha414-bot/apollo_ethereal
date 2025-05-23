import dynamic from "next/dynamic";
import Spinner from "./spinner";

const HrefOnlyLink = dynamic(() => import("./Href"), {
  ssr: true,
  loading: () => (
    <>
      <Spinner noLogo />
    </>
  ),
});

export default HrefOnlyLink;
