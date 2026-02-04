import checkoutNodeJssdk from "@paypal/checkout-server-sdk";

const environment = () => {
  const clientId = process.env.PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;
  const mode = process.env.PAYPAL_MODE || "sandbox";

  if (!clientId || !clientSecret) {
    console.warn("PayPal client ID/secret are not fully configured");
  }

  if (mode === "live") {
    return new checkoutNodeJssdk.core.LiveEnvironment(clientId, clientSecret);
  }
  return new checkoutNodeJssdk.core.SandboxEnvironment(clientId, clientSecret);
};

const paypalClient = new checkoutNodeJssdk.core.PayPalHttpClient(environment());

export default paypalClient;
