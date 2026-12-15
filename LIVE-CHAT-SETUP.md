# Connect live chat and phone notifications

The site's SMS links open a draft in the visitor's texting app. They never send messages on click. Call and the current FAQ remain available if live chat isn't configured or its script fails to load.

1. In the DFW AutoTech tawk.to property, go to Administration → Channels → Chat Widget and copy the public **Direct Chat Link**. Do not use an API key or password. Confirm the property name before enabling.
2. In `index.html`, put that link in the `data-tawk-chat-url` attribute on the `js/live-chat.js` script tag. Leave it blank until ready. When active, tawk.to processes visitor chat messages. Update the website privacy notice as appropriate before publishing.
3. Sign into the tawk.to mobile app with the same property, enable push notifications for new chats, and enable email notifications for missed chats and the offline form. Configure the form to ask only for contact information and a brief description.
4. Before launch, use a test visitor on a separate device: send a test message, receive the push, reply from the phone and confirm the visitor sees it. Then set the property offline and verify a test form notification arrives by email. Check that Call and Text still work with the widget blocked. No real customer data is needed.

Official guides: [widget setup](https://help.tawk.to/article/adding-a-widget-to-your-website), [test mobile push](https://help.tawk.to/article/how-to-test-push-notifications-on-the-tawkto-app), [email notifications](https://help.tawk.to/article/adjusting-mail-notifications).
