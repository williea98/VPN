import SwiftUI
import Auth0
import JWTDecode

struct ContentView: View {
    @State private var isAuthenticated = false
    @State private var credentials: Credentials?
    @State private var errorMessage: String?
    @State private var userName: String?
    @State private var userPicture: String?

    var body: some View {
        VStack(spacing: 20) {
            if isAuthenticated, let credentials = credentials {
                if let name = userName {
                    Text("Welcome, \(name)!")
                        .font(.headline)
                }
                if let picture = userPicture, let url = URL(string: picture) {
                    AsyncImage(url: url) { image in
                        image.resizable().aspectRatio(contentMode: .fit)
                    } placeholder: {
                        ProgressView()
                    }
                    .frame(width: 80, height: 80)
                    .clipShape(Circle())
                }
                Text("Access Token: \(credentials.accessToken ?? "-")")
                    .font(.footnote)
                    .multilineTextAlignment(.center)
                Button("Logout") {
                    logout()
                }
            } else {
                Button("Login with Auth0") {
                    login()
                }
                if let errorMessage = errorMessage {
                    Text(errorMessage)
                        .foregroundColor(.red)
                        .font(.caption)
                }
            }
        }
        .padding()
    }

    func login() {
        Auth0
            .webAuth()
            .useHTTPS() // Use Universal Link callback URL on iOS 17.4+/macOS 14.4+
            .start { result in
                switch result {
                case .success(let credentials):
                    self.credentials = credentials
                    self.isAuthenticated = true
                    self.errorMessage = nil
                    // Decode ID token for user info
                    if let idToken = credentials.idToken,
                       let jwt = try? decode(jwt: idToken),
                       let name = jwt["name"].string,
                       let picture = jwt["picture"].string {
                        self.userName = name
                        self.userPicture = picture
                        print("Name: \(name)")
                        print("Picture URL: \(picture)")
                    } else {
                        self.userName = nil
                        self.userPicture = nil
                    }
                case .failure(let error):
                    self.errorMessage = "Failed with: \(error)"
                }
            }
    }

    func logout() {
        Auth0
            .webAuth()
            .useHTTPS() // Use a Universal Link logout URL on iOS 17.4+ / macOS 14.4+
            .clearSession { result in
                switch result {
                case .success:
                    self.isAuthenticated = false
                    self.credentials = nil
                    self.userName = nil
                    self.userPicture = nil
                    self.errorMessage = nil
                    print("Logged out")
                case .failure(let error):
                    self.errorMessage = "Logout failed: \(error)"
                    print("Failed with: \(error)")
                }
            }
    }
}

struct ContentView_Previews: PreviewProvider {
    static var previews: some View {
        ContentView()
    }
}
