"use client";
import { closePaymentModal, useFlutterwave } from "flutterwave-react-v3";
import { FlutterwaveConfig } from "flutterwave-react-v3/dist/types";
import _ from "lodash";
import {
    createContext,
    forwardRef,
    FunctionComponentElement,
    JSX,
    useContext,
} from "react";
import { usePaystackPayment } from "react-paystack";
import { HookConfig } from "react-paystack/dist/types";
import { appName } from "../_modules/utils";

type onSuccessType = (resp?: any, gateway?: GatewayType) => void;

interface GatewayConfig {
    reference: string;
    amount?: number;
    customer: { name?: string; email: string; phone_number?: string };
    app: {
        logo: string;
        domain: string;
    };
    split?: {
        main_account?: string;
        main_amount: string;
        fee_account?: string;
        fee_amount: string;
    };
    onSuccess?: (resp: any, gateway: GatewayType) => void;
}

interface GatewayContext {
    config?: GatewayConfig;
    publicKey: string;
    onSuccess?: onSuccessType;
    onClose: () => void;
    gateway?: GatewayType;
}

interface GatewayJSXInterface extends GatewayContext {
    children: JSX.Element;
}

interface GatewayConsumerInterface extends GatewayContext {
    children: (arg: Record<string, any>) => any;
}

const GatewayContext = createContext<GatewayContext>({} as GatewayContext);

const GatewayProvider = ({
    config,
    children,
    gateway,
    onSuccess,
    publicKey,
    onClose,
}: GatewayJSXInterface): JSX.Element => {
    return (
        <GatewayContext.Provider
            value={{
                onSuccess,
                onClose,
                gateway,
                config,
                publicKey,
            }}
        >
            {children}
        </GatewayContext.Provider>
    );
};

const GatewayConsumerChild = ({
    children,
    ref,
}: {
    children: any;
    ref: any;
}): FunctionComponentElement<any> => {
    const context = useContext(GatewayContext);
    const { config: contextConfig, onSuccess, gateway, publicKey, onClose } = context;
    const initializePayment = (config: { amount: string }) => {
        const configuration = { ..._.omitBy(contextConfig, _.isUndefined), ..._.omitBy(config, _.isUndefined) }
        const { reference, amount, customer, app, split, } = configuration as GatewayConfig;
        const FlutterwaveConfig: FlutterwaveConfig = {
            public_key: publicKey,
            tx_ref: reference,
            amount: amount || 0,
            currency: "NGN",
            payment_options: "card",
            customer: {
                email: customer.email,
                phone_number: customer.phone_number || "",
                name: customer.name || "",
            },
            meta: { app: app },
            customizations: {
                title: _.upperFirst(appName),
                description:
                    "Pay for our amazing plan. If any issue, reach out to our support.",
                logo: app?.logo || "",
            },
            // subaccounts: [
            //   split?.main_account && {
            //     id: split.main_account,
            //     transaction_split_ratio: 2,
            //     transaction_charge_type: "flat_subaccount",
            //     transaction_charge: split?.main_amount || 0,
            //   },
            //   {
            //     id: split?.fee_account,
            //     transaction_split_ratio: 3,
            //     transaction_charge_type: "flat_subaccount",
            //     transaction_charge: split?.fee_amount || 0,
            //   },
            // ],
            redirect_url: undefined,
        };

        const PaystackConfig: HookConfig = {
            reference: reference,
            publicKey,
            email: customer.email,
            amount: (amount || 0) * 100, //Amount is in the country's lowest currency. E.g Kobo, so 20000 kobo = N200
            firstname: customer?.name?.split(" ")[0] || "",
            lastname: customer?.name?.split(" ")[1] || "",
            phone: customer.phone_number || "",
            split: split?.main_account ? {
                type: "flat",
                bearer_type: "subaccount",
                bearer_subaccount: split?.main_account,
                subaccounts: [
                    // Main Owner Account
                    split?.main_account && {
                        subaccount: split?.main_account,
                        share: Number(split?.main_amount || 0) * 100,
                    },
                    // Transaction Fee Account
                    {
                        subaccount: split?.fee_account,
                        share: Number(split?.fee_amount || 0) * 100,
                    },
                ],
            } : undefined,
            metadata: {
                custom_fields: [
                    {
                        display_name: "Name",
                        variable_name: "name",
                        value: customer.name || "",
                    },
                    {
                        display_name: "App",
                        variable_name: "app",
                        value: app?.domain,
                    },
                ],
            },
        };

        return gateway == "flutterwave"
            ? useFlutterwave(FlutterwaveConfig)({
                callback: (response: any) => {
                    closePaymentModal(); // this will close the modal programmatically
                    onSuccess && onSuccess(response.tx_ref, gateway);
                },
                onClose: () => {
                    console.log(`payment ${gateway} closed.`);
                },
            })
            : usePaystackPayment(PaystackConfig)({
                // config: contextConfig,
                onSuccess: (resp: any) =>
                    onSuccess && onSuccess(resp.reference, gateway),
                onClose,
            })
    };
    return children({
        gateway,
        initializePayment,
        ref,
        onSuccess,
        onClose,
    });
};

const _GatewayConsumer = forwardRef(
    (
        { children, onSuccess, onClose, ...props }: GatewayConsumerInterface,
        ref: any,
    ): JSX.Element => {
        // const onSuccess = paraSuccess ? paraSuccess : (): any => null;
        // const onClose = paraClose ? paraClose : (): any => null;
        return (
            <GatewayProvider {...props} onSuccess={onSuccess} onClose={onClose}>
                <GatewayConsumerChild ref={ref}>{children}</GatewayConsumerChild>
            </GatewayProvider>
        );
    },
);

export default _GatewayConsumer;
