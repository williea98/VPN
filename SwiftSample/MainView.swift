import SwiftUI


struct MainView: View {
    @StateObject private var auth = AuthService()
    
    var body: some View {
        VStack(spacing: 24) {
            Text("Auth0 Swift Sample")
                .font(.largeTitle)
                .fontWeight(.bold)
            if auth.isAuthenticated {
                if let user = auth.userProfile {
                    Text("Welcome, \(user.name ?? user.email ?? "user")!")
                        .multilineTextAlignment(.center)
                        .foregroundColor(.secondary)
                }
                Button("Logout") {
                    auth.logout()
                }
                .buttonStyle(PrimaryButtonStyle())
            } else {
                Text("Please log in to continue.")
                    .foregroundColor(.secondary)
                Button("Login with Auth0") {
                    auth.login()
                }
                .buttonStyle(PrimaryButtonStyle())
            }
        }
        .padding()
    }
}

struct MainView_Previews: PreviewProvider {
    static var previews: some View {
        MainView()
    }
}
