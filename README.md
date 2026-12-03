# Dayline

A mobile app built with Expo, Clerk, and NativeWind.

## Get started

1. Install the packages:

   ```bash
   npm install
   ```

2. Create `.env.local` and add your Clerk publishable key:

   ```bash
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxx
   ```

   To load logs, also add your API address. A phone can't use `localhost`, so use an HTTPS tunnel:

   ```bash
   EXPO_PUBLIC_API_URL=https://your-tunnel-address
   ```

3. Start the app:

   ```bash
   npx expo start
   ```
