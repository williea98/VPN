// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "SwiftSample",
    platforms: [
        .iOS(.v15),
        .macOS(.v11)
    ],
    products: [
        .executable(name: "SwiftSample", targets: ["SwiftSample"])
    ],
    dependencies: [
        .package(url: "https://github.com/auth0/Auth0.swift", from: "2.15.0")
    ],
    targets: [
        .executableTarget(
            name: "SwiftSample",
            dependencies: [
                .product(name: "Auth0", package: "Auth0.swift")
            ]
        )
    ]
)
