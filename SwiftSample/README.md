
# SwiftSample (Auth0 Swift Quickstart)

This sample demonstrates integrating the Auth0.swift SDK into a Swift iOS/macOS application.

## Requirements

- iOS 15+ or macOS 11+
- Xcode 14.x or 15.x
- [Auth0 account](https://auth0.com/)

> **Note:**

> - On iOS 17.4+ and macOS 14.4+, Universal Links can be used for callback/logout URLs (requires Xcode 15.3+ and a paid Apple Developer account). Otherwise, Auth0.swift will use a custom URL scheme.
> - If you do not have a paid Apple Developer account, skip the associated domain step and comment out the two `useHTTPS()` calls in `MainView.swift`.

## Setup

### 1. Configure Auth0 Application

- Create a **Native** application in your Auth0 dashboard.
- Set the **Allowed Callback URLs** and **Allowed Logout URLs**:
  - For iOS:
    - `https://YOUR_AUTH0_DOMAIN/ios/YOUR_BUNDLE_IDENTIFIER/callback`
    - `YOUR_BUNDLE_IDENTIFIER://YOUR_AUTH0_DOMAIN/ios/YOUR_BUNDLE_IDENTIFIER/callback`
  - For macOS:
    - `https://YOUR_AUTH0_DOMAIN/macos/YOUR_BUNDLE_IDENTIFIER/callback`
    - `YOUR_BUNDLE_IDENTIFIER://YOUR_AUTH0_DOMAIN/macos/YOUR_BUNDLE_IDENTIFIER/callback`
- Replace `YOUR_AUTH0_DOMAIN` and `YOUR_BUNDLE_IDENTIFIER` with your actual values.

### 2. Configure Associated Domain (optional, for Universal Links)

- In Xcode, set your bundle identifier and Apple Team in Signing & Capabilities.
- Add `webcredentials:YOUR_AUTH0_DOMAIN` to Associated Domains (replace placeholder).
- In Auth0, go to your app's settings → Advanced Settings → Device Settings:
  - Set **Team ID** to your Apple Team ID.
  - Set **App ID** to your app's bundle identifier.

> **Note:** For associated domains to work, the app must be signed with your team certificate, even for the simulator.

### 3. Configure Auth0.plist

- Copy `Auth0.plist.example` to `Auth0.plist`.
- Fill in your Auth0 **Client ID** and **Domain** (from your Auth0 dashboard).

### 4. Install Auth0.swift SDK

- In Xcode: File > Add Packages > `https://github.com/auth0/Auth0.swift`

### 5. Run the App

- Open `SwiftSampleApp.swift` in Xcode and run on iOS or macOS.

## Files

- `SwiftSampleApp.swift`: App entry point
- `MainView.swift`: Main UI with Auth0 login/logout
- `AuthService.swift`: Auth0 authentication logic
- `PrimaryButtonStyle.swift`: Button style
- `Auth0.plist.example`: Auth0 config template

## Auth0 Docs & Support

- [Auth0 Swift Quickstart](https://auth0.com/docs/quickstart/native/ios-swift)
- [Auth0.swift GitHub](https://github.com/auth0/Auth0.swift)
- [Auth0 Community Forums](https://community.auth0.com/)

> For bug reports or feature requests, use the Auth0.swift GitHub repo. For security issues, follow the [Responsible Disclosure Program](https://auth0.com/responsible-disclosure-policy).
