import dynamic from "next/dynamic";
import Spinner from "./spinner";


const HrefOnlyLink = dynamic(() => import("./Href"), {
  ssr: false,
  loading: () => (
    <>
      <Spinner noLogo />
    </>
  ),
});

export default HrefOnlyLink;
