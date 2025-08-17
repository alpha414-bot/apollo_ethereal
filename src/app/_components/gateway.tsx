import dynamic from "next/dynamic";
import Spinner from "./spinner";

const GatewayConsumer = dynamic(
    () => import("./gateway_ssr").then((mod) => mod.default),
    {
        ssr: false,
        loading: () => <Spinner noLogo text="Loading..." />,
    },
);

export default GatewayConsumer
