# PayPal IPN Forwarder (Cloudflare Worker)

This Cloudflare Worker allows you to use **your own domain** for PayPal IPN, and forwards all IPN POST requests to your real IPN server.

## 🚀 Quick Setup

### 1. Install Wrangler

```
npm install -g wrangler
wrangler login
```

### 2. Deploy the Worker

```
wrangler deploy
```

### 3. Add a route

In Cloudflare Dashboard → Workers → Routes:

```
https://yourdomain.com/paypal-ipn
```

### 4. Set this URL in your PayPal IPN settings

That's it!

---