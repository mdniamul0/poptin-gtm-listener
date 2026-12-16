# Poptin GTM Event Listener

**Free Google Tag Manager listener for Poptin popup tracking.** It fires a `poptin_popup` event every time a Poptin popup is viewed, submitted, closed or a coupon is copied, with the popup name, so you can track Poptin popups and leads in GA4, Google Ads and Meta.

![Poptin GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/poptin-gtm-listener/

---

## What it does

Poptin's script fires its own DOM events on the page: `poptinView`, `poptinSubmit`, `poptinClose` and `couponCopy`. This listener uses them and pushes one clean event to the dataLayer.

```js
{
  event: 'poptin_popup',
  popup_action: 'submit', // view, submit, close or coupon_copy
  poptin_id: '4cbfb95a95366',
  poptin_name: 'Newsletter popup',
  poptin_type: 'lightbox',
  page_path: '/pricing/'
}
```

Built-in safety:

- Never defines `poptinVisible`, `onpoptinSubmit` or `onpoptinClose`. When those functions exist, Poptin stops reporting closes to your dashboard, and other tools that use them can break
- Empty or invalid forms never fire (Poptin blocks them)
- Bots that fill Poptin's hidden spam field are not counted
- Every popup type and embedded forms, on WordPress, Shopify, Wix and any site
- One push per action, also when the tag fires twice
- Never sends what people typed

## Install in 6 steps

1. Keep Poptin installed. Remove old `poptinVisible` / `onpoptinSubmit` / `onpoptinClose` tracking code.
2. **GTM → Tags → New → Custom HTML.** Paste [`poptin-gtm-listener.html`](poptin-gtm-listener.html). Trigger: **All Pages**.
3. **Triggers → New → Custom Event**, event name `poptin_popup`. For leads add `popup_action equals submit`.
4. **Variables → New → Data Layer Variable**: `popup_action`, `poptin_id`, `poptin_name`, `poptin_type`.
5. Fire your **GA4 event** (for example `generate_lead`), **Google Ads conversion** or **Meta Pixel** `Lead` event on the submit trigger.
6. **Preview**, view, close and submit a popup, check Tag Assistant, then **Publish**.

## Files

| File | What it is |
|---|---|
| `poptin-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `poptin-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the push looks like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/poptin-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/poptin-gtm-listener/#advanced

## Step-by-step guides

- [Free form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/)
- [Free GA4 event checker](https://mdniamul.com/free-ga4-event-checker/)

## Need more data? Advanced version

The free code tells you what happened with a popup. The **advanced version** also reads the popup form on submit and sends the lead's SHA-256 hashed email, name and phone, the popup type and goal, button text, coupon code, gamified prize, the marketing consent tick, UTM values, 17 ad click IDs, first-party cookies (`_ga`, `_fbp`, `_fbc`, `_gcl_au` and more), visitor location and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. The code starts from $89, and setup packages are available:

- Prices: https://mdniamul.com/gtm-event-listeners/poptin-gtm-listener/#pricing
- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM or the Poptin script does not load on the page, or an ad blocker blocks `popt.in`.
- **See what Poptin sends:** run `['poptinView','poptinSubmit','poptinClose','couponCopy'].forEach(n=>document.addEventListener(n,e=>console.log(n,e.detail)))` in the console, then use the popup.
- **Two events:** older Poptin callback code or a Poptin "Conversion code" script is still live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Poptin is a trademark of its owner. This project is not made by Poptin.
