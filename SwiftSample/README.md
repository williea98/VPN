# SwiftSample (Auth0 Swift Quickstart)

This sample demonstrates integrating the Auth0.swift SDK into a Swift iOS/macOS application.

## Requirements
- iOS 15+ / macOS 11+
- Xcode 14.x / 15.x

## Setup

### 1. Configure Auth0 Application
- Create a Native application in your Auth0 dashboard.
- Set the Allowed Callback and Logout URLs as described in the main project instructions.

### 2. Configure Associated Domain (optional, for Universal Links)
- In Xcode, set your bundle identifier and Apple Team.
- Add `webcredentials:YOUR_AUTH0_DOMAIN` to Associated Domains.
- In Auth0, set your Team ID and App ID in Advanced Settings > Device Settings.

### 3. Configure Auth0.plist
- Copy `Auth0.plist.example` to `Auth0.plist`.
- Fill in your Auth0 Client ID and Domain.

### 4. Install Auth0.swift SDK
- In Xcode: File > Add Packages > `https://github.com/auth0/Auth0.swift`

### 5. Run the App
- Open `SwiftSampleApp.swift` in Xcode and run on iOS or macOS.

## Files
- `SwiftSampleApp.swift`: App entry point
- `MainView.swift`: Main UI
- `PrimaryButtonStyle.swift`: Button style
- `Auth0.plist.example`: Auth0 config template

## Auth0 Docs
- [Auth0 Swift Quickstart](https://auth0.com/docs/quickstart/native/ios-swift)
- [Auth0.swift GitHub](https://github.com/auth0/Auth0.swift)
